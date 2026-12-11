const { getEntries } = require("../services/historyStore");
const { answerQuestion } = require("../services/aiAnalyst");

const CATEGORIES = [
  "Food",
  "Grocery",
  "Transport",
  "Bills & Utilities",
  "Entertainment",
  "Shopping",
  "Health",
  "Rent",
  "Salary",
  "Transfer",
  "ATM",
  "Other",
];

const CATEGORY_ALIASES = {
  food: "Food",
  grocery: "Grocery",
  groceries: "Grocery",
  vegetables: "Grocery",
  transport: "Transport",
  travel: "Transport",
  cab: "Transport",
  petrol: "Transport",
  "bills & utilities": "Bills & Utilities",
  "bills and utilities": "Bills & Utilities",
  bills: "Bills & Utilities",
  utilities: "Bills & Utilities",
  electricity: "Bills & Utilities",
  recharge: "Bills & Utilities",
  entertainment: "Entertainment",
  movie: "Entertainment",
  shopping: "Shopping",
  clothes: "Shopping",
  health: "Health",
  medical: "Health",
  hospital: "Health",
  rent: "Rent",
  salary: "Salary",
  income: "Salary",
  transfer: "Transfer",
  sent: "Transfer",
  atm: "ATM",
  cash: "ATM",
  other: "Other",
};

const GREETING_WORD = /^(h+i+|hel+o+|hey+|hlo+|namaste|namaskar)$/;
const SHOW_WORDS = ["show", "see", "tell", "display", "all", "give", "what are"];
const PLAIN_EXPENSE_WORDS = new Set([
  "show", "see", "tell", "display", "all", "give", "what", "are", "is", "me", "my", "i", "the", "please", "pls",
  "can", "you", "of", "list", "expense", "expenses", "spend", "spends", "spending", "kharcha", "kharacha", "kharach",
]);
const RESPONSE_CATEGORIES = ["overview", "summary", "overall"];
const RESPONSE_SPENT = ["spent", "spend", "spending", "kharacha", "kharcha", "kharach", "expense", "expenses", "expenditure"];
const RESPONSE_RECEIVED = ["received", "receive", "receives", "receiving", "income", "earned", "credit", "kamai"];
const RESPONSE_NET = ["net", "balance", "profit", "bachat", "savings"];
const RESPONSE_SCORE = ["score", "ledger"];
const RESPONSE_COUNT = ["count", "kitni", "kitne", "how many", "number of"];
const LIST_PHRASES = ["list", "lists", "bullet", "bullets", "show all", "show me all"];
const AMOUNT_PHRASES = ["how much", "total", "sum", "amount", "kitna", "kitne"];
const BALANCE_PHRASES = ["bank balance", "account balance", "current balance", "closing balance", "available balance"];
const ANALYTICAL_WORDS = [
  "why", "should", "suggest", "suggestion", "suggestions", "advice", "tips", "reduce", "cut",
  "habit", "habits", "think", "compare", "comparison", "versus", "vs", "percent", "percentage",
  "difference", "ratio", "average", "trend", "analyse", "analyze", "summarize", "summarise",
];

async function latestStatement(userId = null) {
  const entries = await getEntries({ userId });
  return entries[0] || null;
}

function containsAny(text, words) {
  const padded = ` ${String(text)
    .toLowerCase()
    .replace(/[^a-z0-9&]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;
  return words.some((w) => padded.includes(` ${w} `));
}

function withoutGreeting(text) {
  const words = text.replace(/[^a-z0-9&\u0900-\u097f]+/g, " ").trim().split(/\s+/).filter(Boolean);
  let greeted = false;
  while (words.length && GREETING_WORD.test(words[0])) {
    words.shift();
    greeted = true;
  }
  if (greeted && words[0] === "there") words.shift();
  return words.join(" ");
}

function categoryTotals(transactions, category) {
  let spent = 0;
  let received = 0;
  let count = 0;
  for (const t of transactions) {
    if (t.category !== category) continue;
    count += 1;
    if (t.type === "credit") received += t.amount;
    else spent += t.amount;
  }
  return {
    spent: Math.round(spent * 100) / 100,
    received: Math.round(received * 100) / 100,
    count,
    transactions: transactions.filter((t) => t.category === category).slice(0, 50),
  };
}

function detectCategories(message) {
  const norm = ` ${message
    .toLowerCase()
    .replace(/[^a-z0-9&]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;
  const found = new Set();
  for (const c of CATEGORIES) {
    if (norm.includes(` ${c.toLowerCase()} `)) found.add(c);
  }
  for (const [alias, cat] of Object.entries(CATEGORY_ALIASES)) {
    if (norm.includes(` ${alias} `)) found.add(cat);
  }
  return [...found];
}

function detectCategory(message) {
  return detectCategories(message)[0] || null;
}

function mentionsSpend(text) {
  return /\b(spend\w*|expense\w*|kharcha|kharacha|kharach)\b/.test(text);
}

function asksTopCategory(text) {
  return mentionsSpend(text) && /\bmost\b/.test(text);
}

function asksTopTransaction(text) {
  return (
    /\b(highest|biggest|largest|maximum|max)\b/.test(text) &&
    /\b(expense|payment|transaction|debit|spend|purchase)\b/.test(text)
  );
}

function topTransactionMessage(meta) {
  const debits = (meta.transactions || []).filter((t) => t.type !== "credit");
  if (debits.length === 0) return `No spends found in "${meta.fileName}".`;
  const top = debits.reduce((max, t) => (Number(t.amount) > Number(max.amount) ? t : max));
  return `Your highest expense was ${formatINR(top.amount)} to ${top.merchant} on ${top.date} (${top.category}).`;
}

function balanceMessage(meta) {
  const withBalance = (meta.transactions || []).filter((t) => typeof t.balance === "number");
  if (withBalance.length === 0) {
    return `This statement does not include an account balance. For this period, money received minus money spent is ${formatINR(meta.summary.net)}.`;
  }
  const last = withBalance[withBalance.length - 1];
  return `The last balance shown in this statement is ${formatINR(last.balance)} on ${last.date}.`;
}

function topSpendMessage(meta) {
  const ranked = (meta.summary?.categories || [])
    .filter((c) => Number(c.spent) > 0)
    .sort((a, b) => b.spent - a.spent);
  if (ranked.length === 0) return `No spends found in "${meta.fileName}".`;
  const top = ranked[0];
  let message = `You are spending the most in the ${top.name} category at ${formatINR(top.spent)}.`;
  const specific = ranked.find((c) => c.name !== "Other");
  if (top.name === "Other" && specific) {
    message += ` Among specific categories, your highest spending is in ${specific.name} at ${formatINR(specific.spent)}.`;
  }
  return message;
}

function listTransactions(meta, { flow = "debit", category = null } = {}) {
  let rows = meta.transactions || [];
  const known = CATEGORIES.includes(category) ? category : null;
  if (known) rows = rows.filter((t) => t.category === known);
  if (flow === "debit") rows = rows.filter((t) => t.type !== "credit");
  if (flow === "credit") rows = rows.filter((t) => t.type === "credit");
  const total = Math.round(rows.reduce((sum, t) => sum + (Number(t.amount) || 0), 0) * 100) / 100;
  return {
    items: rows.slice(0, 50).map((t) => ({
      date: t.date,
      merchant: t.merchant,
      category: t.category,
      type: t.type,
      amount: t.amount,
    })),
    count: rows.length,
    total,
    flow,
    category: known,
  };
}

function listReply(meta, options) {
  const result = listTransactions(meta, options);
  const label = result.flow === "credit" ? "received" : result.flow === "all" ? "transactions" : "spends";
  const where = result.category ? ` in ${result.category}` : "";
  if (result.count === 0) {
    return {
      type: "list",
      items: [],
      count: 0,
      message: `No ${label}${where} in "${meta.fileName}".`,
    };
  }
  return {
    type: "list",
    items: result.items,
    count: result.count,
    total: result.total,
    message: `${result.count} ${label}${where} in "${meta.fileName}", total ${formatINR(result.total)}.`,
  };
}

function formatINR(n) {
  return (
    "₹" +
    Number(n || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

function sendResponse(res, payload) {
  res.json(payload);
}

/**
 * Answers single-figure questions from the saved statement. Returns null when the
 * question needs reasoning, compares categories, or does not match, so Gemini can answer.
 */
function localAnswer(lower, meta) {
  const categories = detectCategories(lower);
  if (containsAny(lower, ANALYTICAL_WORDS) || categories.length > 1) return null;

  const asksAmount = containsAny(lower, AMOUNT_PHRASES);
  const category = categories[0] || null;

  if (containsAny(lower, BALANCE_PHRASES)) {
    return { type: "fact", focus: "balance", message: balanceMessage(meta) };
  }

  if (asksTopTransaction(lower) && !category) {
    return { type: "fact", focus: "spent", message: topTransactionMessage(meta) };
  }

  if (asksTopCategory(lower) && !category) {
    return { type: "fact", focus: "spent", message: topSpendMessage(meta) };
  }

  if (category) {
    const totals = categoryTotals(meta.transactions, category);
    if (asksAmount) {
      if (totals.count === 0) {
        return { type: "fact", message: `No "${category}" transactions found in this statement.` };
      }
      const askingReceived = containsAny(lower, RESPONSE_RECEIVED) && !mentionsSpend(lower);
      return {
        type: "fact",
        focus: askingReceived ? "received" : "spent",
        message: askingReceived
          ? `You received ${formatINR(totals.received)} in ${category}.`
          : `You spent ${formatINR(totals.spent)} on ${category.toLowerCase()}.`,
      };
    }
    if (totals.count === 0) {
      return {
        type: "category",
        category,
        message: `No "${category}" transactions found in this statement.`,
        count: 0,
        spent: 0,
        received: 0,
        transactions: [],
      };
    }
    return {
      type: "category",
      category,
      title: `${category} — ${totals.count} transaction${totals.count === 1 ? "" : "s"}`,
      message: `Here are your ${category.toLowerCase()} transactions from "${meta.fileName}".`,
      spent: totals.spent,
      received: totals.received,
      count: totals.count,
      transactions: totals.transactions,
    };
  }

  if (containsAny(lower, RESPONSE_COUNT)) {
    return { type: "fact", focus: "count", message: `${meta.summary.transactionCount} transactions were parsed.` };
  }
  const plainExpenseRequest = lower.split(" ").every((w) => PLAIN_EXPENSE_WORDS.has(w));
  if (mentionsSpend(lower) && !asksAmount && containsAny(lower, SHOW_WORDS) && plainExpenseRequest) {
    return listReply(meta, { flow: "debit" });
  }
  if (asksAmount && containsAny(lower, RESPONSE_SPENT)) {
    return { type: "fact", focus: "spent", message: `You spent ${formatINR(meta.summary.totalSpent)} in total.` };
  }
  if (asksAmount && containsAny(lower, RESPONSE_RECEIVED)) {
    return { type: "fact", focus: "received", message: `You received ${formatINR(meta.summary.totalReceived)} in total.` };
  }
  if (containsAny(lower, RESPONSE_NET)) {
    return {
      type: "fact",
      focus: "net",
      message: `Your net balance is ${formatINR(meta.summary.net)} (${meta.summary.net >= 0 ? "positive" : "negative"}).`,
    };
  }
  if (containsAny(lower, RESPONSE_SCORE)) {
    return { type: "fact", focus: "score", message: `Your ledger score is ${meta.summary.ledgerScore}/100.` };
  }
  if (containsAny(lower, RESPONSE_CATEGORIES)) {
    return { type: "summary", focus: "overview", summary: meta.summary, message: `Overview of "${meta.fileName}":` };
  }
  return null;
}

// POST /api/chat/message — answers a chat message against the latest upload.
async function chatMessage(req, res) {
  const raw = (req.body && req.body.message) || "";
  const message = raw.trim();
  if (!message) {
    return sendResponse(res, { type: "error", message: "Type a message first." });
  }

  const meta = await latestStatement(req.user ? req.user.id : null);
  if (!meta) {
    return sendResponse(res, {
      type: "empty",
      message: "No statement uploaded yet. Upload a PDF on the Statements page first, then come back here.",
    });
  }

  const lower = withoutGreeting(message.toLowerCase());

  if (!lower) {
    return sendResponse(res, {
      type: "greeting",
      message: `Hi! I can help you understand "${meta.fileName}". Pick a category below or ask a question.`,
    });
  }

  if (containsAny(lower, LIST_PHRASES)) {
    const category = detectCategory(lower);
    const flow =
      mentionsSpend(lower) || !containsAny(lower, RESPONSE_RECEIVED)
        ? "debit"
        : "credit";
    return sendResponse(res, listReply(meta, { flow, category }));
  }

  const local = localAnswer(lower, meta);
  if (local) return sendResponse(res, local);

  const answer = await answerQuestion(message, meta);
  if (answer && answer.kind === "tool") {
    if (answer.name === "list_transactions") {
      const flow = ["debit", "credit", "all"].includes(answer.args.flow) ? answer.args.flow : "debit";
      return sendResponse(res, listReply(meta, { flow, category: answer.args.category || null }));
    }
    if (answer.name === "get_total") {
      const focus = answer.args.focus;
      if (focus === "spent") {
        return sendResponse(res, { type: "fact", message: `You spent ${formatINR(meta.summary.totalSpent)} in total.` });
      }
      if (focus === "received") {
        return sendResponse(res, { type: "fact", message: `You received ${formatINR(meta.summary.totalReceived)} in total.` });
      }
      if (focus === "net") {
        return sendResponse(res, { type: "fact", message: `Your net balance is ${formatINR(meta.summary.net)}.` });
      }
      if (focus === "score") {
        return sendResponse(res, { type: "fact", message: `Your ledger score is ${meta.summary.ledgerScore}/100.` });
      }
      if (focus === "count") {
        return sendResponse(res, { type: "fact", message: `${meta.summary.transactionCount} transactions were parsed.` });
      }
    }
  }
  if (answer && answer.kind === "unavailable") {
    return sendResponse(res, {
      type: "fallback",
      categories: CATEGORIES,
      message:
        'The AI assistant is busy right now, so I could not answer that. Try again in a minute, or ask "total spent", "Food", or "Overview".',
    });
  }
  if (answer && answer.kind === "text") {
    return sendResponse(res, {
      type: "analysis",
      message: answer.message,
    });
  }

  return sendResponse(res, {
    type: "fallback",
    categories: CATEGORIES,
    message:
      'I didn\'t quite get that. I can answer things like "Food", "Overview", "total spent", "net balance", or "ledger score" for the latest statement.',
  });
}

module.exports = { chatMessage };
type AnyObj = Record<string, any>;

/**
 * Very small safe evaluator:
 * Supports: ==, !=, true/false, numbers, "strings", null
 * Example:  isTaxable == true
 */
export function evalExpr(expr: string, data: AnyObj): boolean {
  if (!expr || !expr.trim()) return true;

  // Normalize
  const s = expr.trim();

  // Supported operators
  const op = s.includes("!=") ? "!=" : s.includes("==") ? "==" : null;
  if (!op) return false;

  const parts = s.split(op);
  if (parts.length !== 2) return false;

  const leftKey = parts[0].trim();
  const rightRaw = parts[1].trim();

  const leftVal = getValue(data, leftKey);
  const rightVal = parseLiteral(rightRaw);

  if (op === "==") return leftVal === rightVal;
  return leftVal !== rightVal;
}

function getValue(data: AnyObj, key: string) {
  // allow dot paths later; for now simple keys
  return data[key];
}

function parseLiteral(raw: string) {
  if (raw === "true") return true;
  if (raw === "false") return false;
  if (raw === "null") return null;

  // quoted strings
  if (
    (raw.startsWith('"') && raw.endsWith('"')) ||
    (raw.startsWith("'") && raw.endsWith("'"))
  ) {
    return raw.slice(1, -1);
  }

  // number
  const n = Number(raw);
  if (!Number.isNaN(n)) return n;

  // fallback: treat as string (unquoted)
  return raw;
}

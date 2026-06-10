export function applyRules(text, aiResult) {
  const issues = [];
  const lower = text.toLowerCase();

  // -------------------------
  // 1. MISLEADING / TRUTHFULNESS
  // -------------------------
  if (aiResult.risk_level === "high") {
    issues.push("Potentially misleading or deceptive content (ASC: Truthfulness rule)");
  }

  // -------------------------
  // 2. ABSOLUTE CLAIMS (ASC Article V)
  // -------------------------
  const absoluteClaims = ["100%", "guaranteed", "always", "no risk", "instant", "best", "#1"];

  absoluteClaims.forEach(word => {
    if (lower.includes(word)) {
      issues.push(`Absolute claim detected: "${word}" (Requires substantiation)`);
    }
  });

  // -------------------------
  // 3. PROHIBITED WORDS (FDA / ASC)
  // -------------------------
  const prohibitedClaims = ["fda approved", "clinically proven safe", "no side effects"];

  prohibitedClaims.forEach(word => {
    if (lower.includes(word)) {
      issues.push(`Prohibited claim: "${word}"`);
    }
  });

  // -------------------------
  // 4. HEALTH CLAIMS CHECK
  // -------------------------
  if (
    lower.includes("cure") ||
    lower.includes("treat") ||
    lower.includes("heal")
  ) {
    if (!lower.includes("consult your doctor")) {
      issues.push("Health claim without required disclaimer");
    }
  }

  // -------------------------
  // 5. DISCRIMINATION / INSENSITIVE CONTENT
  // -------------------------
  const sensitiveWords = ["ugly", "stupid", "weak", "poor people"];

  sensitiveWords.forEach(word => {
    if (lower.includes(word)) {
      issues.push(`Potentially offensive or discriminatory term: "${word}"`);
    }
  });

  // -------------------------
  // 6. VIOLENCE / CRIME
  // -------------------------
  const violenceWords = ["kill", "attack", "destroy", "violence"];

  violenceWords.forEach(word => {
    if (lower.includes(word)) {
      issues.push(`Violence-related content detected: "${word}"`);
    }
  });

  // -------------------------
  // 7. SEXUAL / INDECENT (basic detection)
  // -------------------------
  const sexualWords = ["sexy", "hot body", "nude"];

  sexualWords.forEach(word => {
    if (lower.includes(word)) {
      issues.push(`Potential indecent or sexual content: "${word}"`);
    }
  });

  // -------------------------
  // FINAL RESULT
  // -------------------------
  let status = "PASS";
  if (issues.length > 0) status = "FAIL";

  let score = Math.max(100 - issues.length * 10, 0);

  return {
    status,
    score,
    issues
  };
}
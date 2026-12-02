import express from 'express';
import type { Request, Response } from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

// Parses a query parameter as a finite number.
// Returns null if it is missing, empty, repeated, or not a valid number.
function parseOperand(value: unknown): number | null {
  if (typeof value !== 'string' || value.trim() === '') return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

// Reads `a` and `b` from the query string. Sends the 400 response and
// returns null if either one is invalid.
function getOperands(req: Request, res: Response): { a: number; b: number } | null {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);
  if (a === null || b === null) {
    res.status(400).json({ error: 'Invalid operands' });
    return null;
  }
  return { a, b };
}

// GET /api/v1/add?a=&b= -> { result: a + b }
app.get('/api/v1/add', function (req, res) {
  const operands = getOperands(req, res);
  if (!operands) return;
  res.json({ result: operands.a + operands.b });
});

// GET /api/v1/subtract?a=&b= -> { result: a - b }
app.get('/api/v1/subtract', function (req, res) {
  const operands = getOperands(req, res);
  if (!operands) return;
  res.json({ result: operands.a - operands.b });
});

// GET /api/v1/multiply?a=&b= -> { result: a * b }
app.get('/api/v1/multiply', function (req, res) {
  const operands = getOperands(req, res);
  if (!operands) return;
  res.json({ result: operands.a * operands.b });
});

// GET /api/v1/divide?a=&b= -> { result: a / b }, 400 if b is 0
app.get('/api/v1/divide', function (req, res) {
  const operands = getOperands(req, res);
  if (!operands) return;
  if (operands.b === 0) {
    res.status(400).json({ error: 'Division by zero' });
    return;
  }
  res.json({ result: operands.a / operands.b });
});

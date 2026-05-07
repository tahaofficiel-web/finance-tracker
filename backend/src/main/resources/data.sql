-- Sample seed data. Password hash below = BCrypt of "password123".
INSERT INTO users (id, email, password, name, country, monthly_income)
SELECT 1, 'demo@fintrack.com', '$2a$10$7Q7ix7sH8r6Y8oX0gVj0qO0r1cM3yV3y3Wf6cR0H0o5Y6JZ8bL3Pe', 'John Doe', 'United States', 4500
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email='demo@fintrack.com');

INSERT INTO budgets (user_id, category, monthly_limit)
SELECT 1, 'Housing', 2000 WHERE NOT EXISTS (SELECT 1 FROM budgets WHERE user_id=1 AND category='Housing');
INSERT INTO budgets (user_id, category, monthly_limit)
SELECT 1, 'Food & Dining', 1000 WHERE NOT EXISTS (SELECT 1 FROM budgets WHERE user_id=1 AND category='Food & Dining');
INSERT INTO budgets (user_id, category, monthly_limit)
SELECT 1, 'Transport', 800 WHERE NOT EXISTS (SELECT 1 FROM budgets WHERE user_id=1 AND category='Transport');

INSERT INTO transactions (user_id, name, category, amount, type, tx_date)
SELECT 1, 'Salary', 'Income', 4500, 'income', CURRENT_DATE
WHERE NOT EXISTS (SELECT 1 FROM transactions WHERE user_id=1 AND name='Salary');
INSERT INTO transactions (user_id, name, category, amount, type, tx_date)
SELECT 1, 'Rent', 'Housing', 1393.88, 'expense', CURRENT_DATE
WHERE NOT EXISTS (SELECT 1 FROM transactions WHERE user_id=1 AND name='Rent');
INSERT INTO transactions (user_id, name, category, amount, type, tx_date)
SELECT 1, 'Groceries', 'Food & Dining', 184.20, 'expense', CURRENT_DATE
WHERE NOT EXISTS (SELECT 1 FROM transactions WHERE user_id=1 AND name='Groceries');

INSERT INTO notifications (user_id, title, body, is_read)
SELECT 1, 'Welcome to FinTrack', 'Your backend is connected!', FALSE
WHERE NOT EXISTS (SELECT 1 FROM notifications WHERE user_id=1 AND title='Welcome to FinTrack');
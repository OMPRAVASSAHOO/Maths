# Equation Solver Pro

Equation Solver Pro is a modern, responsive single-page application built with pure HTML, CSS and JavaScript (ES6 modules). It supports solving linear systems (with detailed Gaussian elimination steps) and polynomial root finding (with iterative algorithms). The app uses math.js for numerical and complex arithmetic and stores history in localStorage.

Features
- Linear equation solver with step-by-step Gaussian elimination, RREF, back substitution
- Polynomial solver with exact formulas for degree 1 & 2 and Durand-Kerner / Newton methods for higher degrees
- Matrix operations (determinant, rank) and support for large systems
- Responsive UI with glassmorphism, dark & light themes, animations
- History saved in localStorage with export/print/copy options
- Export results to JSON, CSV, TXT and copy to clipboard

Setup
1. Clone or download the repository.
2. Serve the folder using a simple HTTP server (required for modules):
   - Python: `python -m http.server 8000`
   - Node: `npx http-server .`
3. Open `http://localhost:8000/EquationSolver/` in your browser.

Notes
- This project is intentionally implemented without frontend frameworks to stay lightweight and transparent.
- The numerical methods are implemented for demonstration and may require tuning for extreme cases (very high degrees or ill-conditioned matrices).

License: MIT

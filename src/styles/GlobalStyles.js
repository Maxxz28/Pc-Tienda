import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  :root {
    --bg-color: #EDE6E3;
    --text-color: #1C1917;
    --text-muted: #57534E;
    --card-bg: #F8F4F2;
    --navbar-bg: #1C1917;
    --navbar-text: #F3E8E8;
    --navbar-text-soft: #A8A29E;
    --navbar-accent: #F87171;
    --navbar-accent-hover: #FCA5A5;
    --footer-bg: #1C1917;
    --footer-text: #FAF7F6;
    --border-color: rgba(60, 20, 20, 0.12);
    --btn-primary: #DC2626;
    --btn-primary-hover: #B91C1C;
    --btn-primary-strong: #B91C1C;
    --btn-primary-fill: #DC2626;
    --btn-primary-fill-hover: #B91C1C;
    --accent-color: #F59E0B;
    --btn-danger: #EF4444;
    --card-shadow: 0 1px 2px rgba(60, 20, 20, 0.1), 0 6px 18px rgba(60, 20, 20, 0.08);
    --price-color: #1C1917;
    --success-color: #15803d;

    /* Puente entre las variables propias y Bootstrap */
    --bs-body-bg: var(--bg-color);
    --bs-body-color: var(--text-color);
    --bs-border-color: var(--border-color);
    --bs-secondary-color: var(--text-muted);
    --bs-tertiary-bg: var(--bg-color);
    --bs-emphasis-color: var(--text-color);
    --bs-link-color: var(--btn-primary);
    --bs-link-hover-color: var(--btn-primary-hover);
    --bs-primary: #dc2626;
    --bs-primary-rgb: 220, 38, 38;
    --bs-body-font-family: 'Manrope Variable', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    --font-heading: 'Manrope Variable', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    --bs-border-radius: 0.5rem;
  }

  [data-theme="dark"] {
    --bg-color: #0F0A0A;
    --text-color: #F3E8E8;
    --text-muted: #A8A29E;
    --card-bg: #1C1414;
    --navbar-bg: #1C1414;
    --navbar-text: #F3E8E8;
    --navbar-text-soft: #A8A29E;
    --navbar-accent: #FCA5A5;
    --navbar-accent-hover: #FECACA;
    --footer-bg: #080505;
    --footer-text: #A8A29E;
    --border-color: rgba(255, 255, 255, 0.08);
    --btn-primary: #EF4444;
    --btn-primary-hover: #DC2626;
    --btn-primary-strong: #F87171;
    --accent-color: #FBBF24;
    --card-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.5);
    --price-color: #FBBF24;
    --success-color: #4ade80;
  }

  * {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    min-height: 100vh;
    font-family: 'Manrope Variable', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: var(--bg-color);
    color: var(--text-color);
    transition: background-color 0.3s, color 0.3s;
    -webkit-font-smoothing: antialiased;
  }

  #root {
    min-height: 100vh;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-heading);
    font-weight: 700;
    letter-spacing: -0.015em;
    color: var(--text-color);
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  a:hover {
    color: inherit;
  }

  a:focus:not(:focus-visible),
  button:focus:not(:focus-visible) {
    outline: none;
  }

  button:focus-visible,
  a:focus-visible {
    outline: 2px solid var(--btn-primary);
    outline-offset: 2px;
  }

  ::selection {
    background-color: var(--btn-primary);
    color: #fff;
  }

  /* ---- Adaptación de React-Bootstrap al tema ---- */
  .btn-primary {
    --bs-btn-bg: var(--btn-primary-fill);
    --bs-btn-border-color: var(--btn-primary-fill);
    --bs-btn-hover-bg: var(--btn-primary-fill-hover);
    --bs-btn-hover-border-color: var(--btn-primary-fill-hover);
    --bs-btn-active-bg: var(--btn-primary-fill-hover);
    --bs-btn-active-border-color: var(--btn-primary-fill-hover);
    --bs-btn-disabled-bg: var(--btn-primary-fill);
    --bs-btn-disabled-border-color: var(--btn-primary-fill);
    --bs-btn-color: #fff;
    --bs-btn-hover-color: #fff;
    --bs-btn-active-color: #fff;
    --bs-btn-disabled-color: #fff;
  }

  .btn-outline-primary {
    --bs-btn-color: var(--btn-primary-strong);
    --bs-btn-border-color: var(--btn-primary);
    --bs-btn-hover-bg: var(--btn-primary-fill);
    --bs-btn-hover-border-color: var(--btn-primary-fill);
    --bs-btn-active-bg: var(--btn-primary-fill);
    --bs-btn-active-border-color: var(--btn-primary-fill);
    --bs-btn-disabled-color: var(--btn-primary-strong);
    --bs-btn-disabled-border-color: var(--btn-primary);
  }

  .btn-danger {
    --bs-btn-bg: var(--btn-primary-fill);
    --bs-btn-border-color: var(--btn-primary-fill);
    --bs-btn-hover-bg: var(--btn-primary-fill-hover);
    --bs-btn-hover-border-color: var(--btn-primary-fill-hover);
    --bs-btn-active-bg: var(--btn-primary-fill-hover);
    --bs-btn-active-border-color: var(--btn-primary-fill-hover);
    --bs-btn-disabled-bg: var(--btn-primary-fill);
    --bs-btn-disabled-border-color: var(--btn-primary-fill);
  }

  .btn-outline-danger {
    --bs-btn-color: var(--btn-primary-strong);
    --bs-btn-border-color: var(--btn-primary);
    --bs-btn-hover-bg: var(--btn-primary-fill);
    --bs-btn-hover-border-color: var(--btn-primary-fill);
    --bs-btn-active-bg: var(--btn-primary-fill);
    --bs-btn-active-border-color: var(--btn-primary-fill);
  }

  .btn-outline-secondary {
    --bs-btn-color: var(--text-muted);
  }

  .btn-link {
    --bs-btn-color: var(--btn-primary-strong);
    --bs-btn-hover-color: var(--btn-primary-hover);
  }

  .btn-success {
    --bs-btn-bg: #10b981;
    --bs-btn-border-color: #10b981;
    --bs-btn-hover-bg: #059669;
    --bs-btn-hover-border-color: #059669;
  }

  .form-control,
  .form-select {
    background-color: var(--bg-color);
    color: var(--text-color);
    border-color: var(--border-color);
  }

  .form-control:focus,
  .form-select:focus {
    background-color: var(--bg-color);
    color: var(--text-color);
    border-color: var(--btn-primary);
    box-shadow: 0 0 0 0.2rem rgba(220, 38, 38, 0.18);
  }

  .form-control::placeholder {
    color: var(--text-muted);
    opacity: 0.8;
  }

  .form-check-input:checked {
    background-color: var(--btn-primary);
    border-color: var(--btn-primary);
  }

  .card {
    --bs-card-bg: var(--card-bg);
    --bs-card-color: var(--text-color);
    --bs-card-border-color: var(--border-color);
    --bs-card-cap-bg: transparent;
  }

  .table {
    --bs-table-bg: transparent;
    --bs-table-color: var(--text-color);
    --bs-table-border-color: var(--border-color);
    --bs-table-striped-color: var(--text-color);
    --bs-table-hover-color: var(--text-color);
    --bs-table-hover-bg: rgba(220, 38, 38, 0.05);
  }

  .table > thead {
    background-color: var(--bg-color);
  }

  .modal-content {
    background-color: var(--card-bg);
    color: var(--text-color);
    border-color: var(--border-color);
    border-radius: 14px;
  }

  .modal-header,
  .modal-footer {
    border-color: var(--border-color);
  }

  [data-theme="dark"] .btn-close {
    filter: invert(1) grayscale(100%) brightness(200%);
  }

  .list-group {
    --bs-list-group-bg: transparent;
    --bs-list-group-color: var(--text-color);
    --bs-list-group-border-color: var(--border-color);
  }

  .alert-danger {
    --bs-alert-bg: rgba(239, 68, 68, 0.12);
    --bs-alert-border-color: rgba(239, 68, 68, 0.3);
    --bs-alert-color: var(--btn-danger);
  }

  .pagination {
    --bs-pagination-bg: var(--card-bg);
    --bs-pagination-color: var(--text-color);
    --bs-pagination-border-color: var(--border-color);
    --bs-pagination-hover-bg: var(--bg-color);
    --bs-pagination-hover-color: var(--btn-primary);
    --bs-pagination-hover-border-color: var(--btn-primary);
    --bs-pagination-focus-bg: var(--bg-color);
    --bs-pagination-focus-color: var(--btn-primary);
    --bs-pagination-active-bg: var(--btn-primary);
    --bs-pagination-active-border-color: var(--btn-primary);
    --bs-pagination-disabled-bg: var(--card-bg);
    --bs-pagination-disabled-color: var(--text-muted);
    --bs-pagination-disabled-border-color: var(--border-color);
  }

  .dropdown-menu {
    --bs-dropdown-bg: var(--card-bg);
    --bs-dropdown-link-color: var(--text-color);
    --bs-dropdown-link-hover-bg: var(--bg-color);
    --bs-dropdown-border-color: var(--border-color);
  }

  .text-muted {
    color: var(--text-muted) !important;
  }
`;

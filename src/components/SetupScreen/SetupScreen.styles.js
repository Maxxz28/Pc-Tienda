import styled from 'styled-components';

export const SetupWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: var(--bg-color);
`;

export const SetupCard = styled.div`
  max-width: 720px;
  width: 100%;
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  box-shadow: var(--card-shadow);
  padding: 2.5rem;
  color: var(--text-color);

  h1 {
    margin-bottom: 1rem;
    color: var(--text-color);
  }

  > p {
    color: var(--text-muted);
    line-height: 1.6;
  }

  code {
    background: var(--bg-color);
    padding: 0.1rem 0.35rem;
    border-radius: 4px;
    font-size: 0.9em;
  }
`;

export const SetupSteps = styled.ol`
  margin: 1.5rem 0;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  line-height: 1.5;

  pre {
    margin-top: 0.5rem;
    padding: 0.85rem;
    background: var(--bg-color);
    border: 1px solid var(--border-color);
    border-radius: 6px;
    font-size: 0.8rem;
    overflow-x: auto;
    white-space: pre-wrap;
    word-break: break-all;
  }
`;

export const SetupMissing = styled.div`
  border-top: 1px solid var(--border-color);
  padding-top: 1rem;
  font-size: 0.9rem;

  ul {
    margin: 0.5rem 0 0;
    padding-left: 1.25rem;
    color: var(--text-muted);
  }
`;

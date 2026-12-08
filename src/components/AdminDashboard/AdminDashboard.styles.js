import styled from 'styled-components';

export const KpiGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

export const Kpi = styled.div`
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

export const KpiIcon = styled.span`
  color: var(--btn-primary);
  font-size: 1.1rem;
  margin-bottom: 0.35rem;
`;

export const KpiValue = styled.span`
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--text-color);
  line-height: 1.1;
`;

export const KpiLabel = styled.span`
  font-size: 0.78rem;
  color: var(--text-muted);
`;

export const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 1.25rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const Panel = styled.section`
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 1.35rem;
`;

export const PanelHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
  flex-wrap: wrap;

  h3 {
    color: var(--text-color);
    font-size: 1.05rem;
    margin: 0;
  }

  span {
    color: var(--text-muted);
    font-size: 0.8rem;
  }
`;

export const BarChart = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.5rem;
  height: 200px;
`;

export const BarColumn = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  height: 100%;
`;

export const BarTrack = styled.div`
  flex: 1;
  width: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
`;

export const Bar = styled.div`
  width: 60%;
  max-width: 42px;
  min-height: 4px;
  height: ${({ $height }) => `${Math.max($height, 2)}%`};
  background: linear-gradient(180deg, var(--btn-primary), rgba(220, 38, 38, 0.35));
  border-radius: 6px 6px 0 0;
  transition: height 0.4s ease;
`;

export const BarLabel = styled.span`
  font-size: 0.75rem;
  color: var(--text-muted);
  text-transform: capitalize;
`;

export const BarValue = styled.span`
  font-size: 0.7rem;
  color: var(--text-muted);
  min-height: 1rem;
  white-space: nowrap;
`;

export const RankList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
`;

export const RankRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;

export const RankInfo = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  align-items: baseline;
`;

export const RankName = styled.span`
  color: var(--text-color);
  font-size: 0.88rem;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const RankUnits = styled.span`
  color: var(--text-muted);
  font-size: 0.75rem;
  white-space: nowrap;
`;

export const RankTrack = styled.div`
  height: 8px;
  width: 100%;
  background-color: var(--card-bg);
  border-radius: 20px;
  overflow: hidden;
`;

export const RankBar = styled.div`
  height: 100%;
  width: ${({ $width }) => `${Math.max($width, 2)}%`};
  background: linear-gradient(90deg, var(--btn-primary), var(--accent-color));
  border-radius: 20px;
  transition: width 0.4s ease;
`;

export const EmptyNote = styled.p`
  color: var(--text-muted);
  font-size: 0.9rem;
  text-align: center;
  padding: 2rem 0;
  margin: 0;
`;

export const PanelAction = styled.button`
  background: none;
  border: none;
  padding: 0;
  color: var(--btn-primary-strong);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export const LowStockPanel = styled(Panel)`
  margin-top: 1.25rem;
`;

export const LowStockList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.6rem;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

export const LowStockRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.6rem 0.75rem;
  border: 1px solid var(--border-color);
  border-radius: 10px;
  background-color: var(--card-bg);
  min-width: 0;
`;

export const LowStockInfo = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const LowStockName = styled.span`
  color: var(--text-color);
  font-size: 0.88rem;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const LowStockMeta = styled.span`
  color: var(--text-muted);
  font-size: 0.74rem;
`;

export const StockPill = styled.span`
  flex-shrink: 0;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  background-color: ${({ $out }) => (
    $out ? 'rgba(239, 68, 68, 0.15)' : 'rgba(245, 158, 11, 0.18)'
  )};
  color: ${({ $out }) => ($out ? '#b91c1c' : '#7c2d12')};

  [data-theme='dark'] & {
    color: ${({ $out }) => ($out ? 'var(--btn-danger)' : '#fbbf24')};
  }
`;

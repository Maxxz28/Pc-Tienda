import { ORDER_STATUSES } from '../../services/orders';
import { getOrderHistory } from '../../utils/orderHistory';
import { formatDateTime } from '../../utils/dates';
import {
  Timeline,
  TimelineTitle,
  TimelineItem,
  TimelineDot,
  TimelineInfo,
  TimelineStatus,
  TimelineDate,
} from './OrderTimeline.styles';

const statusLabel = (id) =>
  ORDER_STATUSES.find((status) => status.id === id)?.label || id;

const OrderTimeline = ({ order, title = 'Seguimiento del pedido' }) => {
  const entries = getOrderHistory(order);

  if (entries.length === 0) return null;

  return (
    <Timeline>
      <TimelineTitle>{title}</TimelineTitle>
      {entries.map((entry, index) => (
        <TimelineItem key={`${entry.estado}-${index}`}>
          <TimelineDot $status={entry.estado} />
          <TimelineInfo>
            <TimelineStatus>{statusLabel(entry.estado)}</TimelineStatus>
            <TimelineDate>
              {entry.fecha ? formatDateTime(entry.fecha) : 'Fecha no registrada'}
            </TimelineDate>
          </TimelineInfo>
        </TimelineItem>
      ))}
    </Timeline>
  );
};

export default OrderTimeline;

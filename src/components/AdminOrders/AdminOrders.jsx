import { useMemo, useState } from 'react';
import { Button, Form, Modal, Pagination as BsPagination } from 'react-bootstrap';
import {
  FaChevronLeft,
  FaChevronRight,
  FaEye,
  FaFileCsv,
  FaSearch,
  FaSyncAlt,
} from 'react-icons/fa';
import Spinner from '../Spinner/Spinner';
import OrderTimeline from '../OrderTimeline/OrderTimeline';
import { ORDER_STATUSES } from '../../services/orders';
import { formatDateTime } from '../../utils/dates';
import { downloadCsv } from '../../utils/csv';
import {
  TableContainer,
  AdminTable,
  TableMeta,
  AdminPagination,
  PaginationButtons,
  ActionButton,
} from '../../pages/Admin.styles';
import {
  OrdersError,
  OrdersHeader,
  OrdersToolbar,
  OrdersEmpty,
  StatusBadge,
  OrderModalMeta,
  OrderProducts,
  OrderProductRow,
  OrderSummary,
} from './AdminOrders.styles';

const ORDERS_PER_PAGE = 8;

const shortId = (id) => `#${id.slice(0, 8).toUpperCase()}`;

const getStatus = (id) =>
  ORDER_STATUSES.find((status) => status.id === id) || ORDER_STATUSES[0];

const AdminOrders = ({ orders, loading, error, savingId, onStatusChange, onRefresh }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [page, setPage] = useState(1);
  const [modalOrder, setModalOrder] = useState(null);

  const filteredOrders = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesStatus = statusFilter === 'todos' || order.estado === statusFilter;
      if (!matchesStatus) return false;
      if (!term) return true;

      return (
        order.id.toLowerCase().includes(term) ||
        order.userName.toLowerCase().includes(term) ||
        order.userEmail.toLowerCase().includes(term) ||
        `${order.datos?.nombre || ''} ${order.datos?.apellido || ''}`
          .toLowerCase()
          .includes(term)
      );
    });
  }, [orders, searchTerm, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / ORDERS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * ORDERS_PER_PAGE;
  const currentOrders = filteredOrders.slice(start, start + ORDERS_PER_PAGE);

  const handleStatusChange = (order, nextStatus) => {
    if (nextStatus === order.estado) return;
    onStatusChange(order, nextStatus);
  };

  const handleExport = () => {
    downloadCsv(
      'pedidos-pc-tienda.csv',
      ['Pedido', 'Fecha', 'Cliente', 'Email', 'Productos', 'Unidades', 'Total', 'Estado'],
      orders.map((order) => [
        order.id,
        formatDateTime(order.creadoEn),
        order.userName,
        order.userEmail,
        order.items.map((item) => `${item.quantity}x ${item.title}`).join(' | '),
        order.items.reduce((acc, item) => acc + item.quantity, 0),
        order.total,
        getStatus(order.estado).label,
      ])
    );
  };

  return (
    <div>
      <OrdersHeader>
        <div>
          <h3>Pedidos</h3>
          <p>Gestioná el estado de las compras y revisá el detalle de cada una.</p>
        </div>
        <div className="d-flex gap-2 flex-wrap">
          <Button variant="secondary" onClick={onRefresh}>
            <FaSyncAlt className="me-2" size={13} /> Actualizar
          </Button>
          <Button variant="primary" onClick={handleExport} disabled={orders.length === 0}>
            <FaFileCsv className="me-2" size={14} /> Exportar pedidos
          </Button>
        </div>
      </OrdersHeader>

      <OrdersToolbar>
        <div className="orders-search">
          <FaSearch size={14} />
          <input
            type="search"
            placeholder="Buscar por pedido, cliente o email..."
            value={searchTerm}
            onChange={(event) => {
              setSearchTerm(event.target.value);
              setPage(1);
            }}
            aria-label="Buscar pedidos"
          />
        </div>
        <Form.Select
          size="sm"
          value={statusFilter}
          onChange={(event) => {
            setStatusFilter(event.target.value);
            setPage(1);
          }}
          aria-label="Filtrar por estado"
        >
          <option value="todos">Todos los estados</option>
          {ORDER_STATUSES.map((status) => (
            <option key={status.id} value={status.id}>{status.label}</option>
          ))}
        </Form.Select>
      </OrdersToolbar>

      {loading ? (
        <Spinner center size={34} label="Cargando pedidos..." />
      ) : error ? (
        <OrdersError>
          <p>{error}</p>
          <Button variant="primary" size="sm" onClick={onRefresh}>Reintentar</Button>
        </OrdersError>
      ) : orders.length === 0 ? (
        <OrdersEmpty>
          <h4>Todavía no hay pedidos</h4>
          <p>Cuando un cliente compre, la orden va a aparecer acá.</p>
        </OrdersEmpty>
      ) : (
        <>
          <TableContainer>
            <AdminTable hover responsive>
              <thead>
                <tr>
                  <th>Pedido</th>
                  <th>Cliente</th>
                  <th>Productos</th>
                  <th>Total</th>
                  <th>Estado</th>
                  <th>Ver</th>
                </tr>
              </thead>
              <tbody>
                {currentOrders.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-4" style={{ color: 'var(--text-muted)' }}>
                      No se encontraron pedidos con ese filtro.
                    </td>
                  </tr>
                ) : (
                  currentOrders.map((order) => (
                    <tr key={order.id}>
                      <td>
                        <strong>{shortId(order.id)}</strong>
                        <br />
                        <TableMeta>{formatDateTime(order.creadoEn)}</TableMeta>
                      </td>
                      <td>
                        <strong>{order.userName}</strong>
                        <br />
                        <TableMeta>{order.userEmail}</TableMeta>
                      </td>
                      <td>
                        {order.items.reduce((acc, item) => acc + item.quantity, 0)} u.
                        <br />
                        <TableMeta>
                          {order.items.length} {order.items.length === 1 ? 'producto' : 'productos'}
                        </TableMeta>
                      </td>
                      <td>
                        <strong style={{ color: 'var(--btn-primary-strong)' }}>
                          ${order.total.toLocaleString('es-AR')}
                        </strong>
                      </td>
                      <td>
                        <Form.Select
                          size="sm"
                          value={order.estado}
                          disabled={savingId === order.id}
                          onChange={(event) => handleStatusChange(order, event.target.value)}
                          aria-label={`Estado del pedido ${shortId(order.id)}`}
                          style={{ minWidth: '125px' }}
                        >
                          {ORDER_STATUSES.map((status) => (
                            <option key={status.id} value={status.id}>{status.label}</option>
                          ))}
                        </Form.Select>
                      </td>
                      <td>
                        <ActionButton
                          type="button"
                          title="Ver detalle del pedido"
                          aria-label={`Ver pedido ${shortId(order.id)}`}
                          onClick={() => setModalOrder(order)}
                        >
                          <FaEye size={16} />
                        </ActionButton>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </AdminTable>
          </TableContainer>

          {totalPages > 1 && (
            <AdminPagination>
              <span>
                Página {safePage} de {totalPages} · {filteredOrders.length} pedidos
              </span>
              <PaginationButtons>
                <BsPagination className="mb-0">
                  <BsPagination.Item
                    onClick={() => setPage(Math.max(1, safePage - 1))}
                    disabled={safePage === 1}
                    aria-label="Página anterior"
                  >
                    <FaChevronLeft size={12} />
                  </BsPagination.Item>
                  <BsPagination.Item
                    onClick={() => setPage(Math.min(totalPages, safePage + 1))}
                    disabled={safePage === totalPages}
                    aria-label="Página siguiente"
                  >
                    <FaChevronRight size={12} />
                  </BsPagination.Item>
                </BsPagination>
              </PaginationButtons>
            </AdminPagination>
          )}
        </>
      )}

      <Modal show={Boolean(modalOrder)} onHide={() => setModalOrder(null)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            Pedido {modalOrder ? shortId(modalOrder.id) : ''}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {modalOrder && (
            <>
              <OrderModalMeta>
                <span><strong>Cliente:</strong> {modalOrder.userName}</span>
                <span><strong>Email:</strong> {modalOrder.userEmail}</span>
                <span><strong>Fecha:</strong> {formatDateTime(modalOrder.creadoEn)}</span>
                <span><strong>Envío:</strong> {modalOrder.datos?.nombre} {modalOrder.datos?.apellido}</span>
                <span><strong>Teléfono:</strong> {modalOrder.datos?.telefono || '-'}</span>
                <span>
                  <strong>Estado:</strong>{' '}
                  <StatusBadge $status={modalOrder.estado}>
                    {getStatus(modalOrder.estado).label}
                  </StatusBadge>
                </span>
              </OrderModalMeta>

              <OrderProducts>
                {modalOrder.items.map((item, index) => (
                  <OrderProductRow key={`${item.id}-${index}`}>
                    <span>{item.quantity}x {item.title}</span>
                    <span>${(item.price * item.quantity).toLocaleString('es-AR')}</span>
                  </OrderProductRow>
                ))}
              </OrderProducts>

              <OrderSummary>
                <span>Total</span>
                <span>${modalOrder.total.toLocaleString('es-AR')}</span>
              </OrderSummary>

              <OrderTimeline order={modalOrder} title="Historial del pedido" />
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setModalOrder(null)}>Cerrar</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AdminOrders;

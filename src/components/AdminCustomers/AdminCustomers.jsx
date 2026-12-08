import { useMemo, useState } from 'react';
import { Button } from 'react-bootstrap';
import { FaSearch, FaSyncAlt } from 'react-icons/fa';
import Spinner from '../Spinner/Spinner';
import { formatDateTime } from '../../utils/dates';
import {
  TableContainer,
  AdminTable,
  TableMeta,
} from '../../pages/Admin.styles';
import {
  CustomersHeader,
  CustomersToolbar,
  CustomersError,
  CustomersEmpty,
  RoleBadge,
  CustomerName,
} from './AdminCustomers.styles';

const AdminCustomers = ({ customers = [], orders = [], loading, error, onRefresh }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const statsByUser = useMemo(() => {
    const map = {};

    orders.forEach((order) => {
      const uid = order.userId;
      if (!uid) return;

      if (!map[uid]) {
        map[uid] = { orders: 0, spent: 0, last: null };
      }

      map[uid].orders += 1;
      if (order.estado !== 'cancelado') {
        map[uid].spent += order.total;
      }

      if (order.creadoEn && (!map[uid].last || order.creadoEn > map[uid].last)) {
        map[uid].last = order.creadoEn;
      }
    });

    return map;
  }, [orders]);

  const rows = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return customers
      .map((customer) => ({
        ...customer,
        stats: statsByUser[customer.uid] || { orders: 0, spent: 0, last: null },
      }))
      .filter((customer) => {
        if (!term) return true;
        return (
          (customer.nombre || '').toLowerCase().includes(term) ||
          (customer.email || '').toLowerCase().includes(term)
        );
      })
      .sort((a, b) => b.stats.spent - a.stats.spent);
  }, [customers, searchTerm, statsByUser]);

  const totalSpent = rows.reduce((acc, customer) => acc + customer.stats.spent, 0);

  return (
    <div>
      <CustomersHeader>
        <div>
          <h3>Clientes</h3>
          <p>{customers.length} registrados · {`$${totalSpent.toLocaleString('es-AR')}`} comprados.</p>
        </div>
        <Button variant="secondary" onClick={onRefresh}>
          <FaSyncAlt className="me-2" size={13} /> Actualizar
        </Button>
      </CustomersHeader>

      <CustomersToolbar>
        <FaSearch size={14} />
        <input
          type="search"
          placeholder="Buscar por nombre o email..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          aria-label="Buscar clientes"
        />
      </CustomersToolbar>

      {loading ? (
        <Spinner center size={34} label="Cargando clientes..." />
      ) : error ? (
        <CustomersError>
          <p>{error}</p>
          <Button variant="primary" size="sm" onClick={onRefresh}>Reintentar</Button>
        </CustomersError>
      ) : customers.length === 0 ? (
        <CustomersEmpty>
          <h4>Todavía no hay clientes registrados</h4>
          <p>Cuando alguien cree una cuenta, va a aparecer en esta lista.</p>
        </CustomersEmpty>
      ) : (
        <TableContainer>
          <AdminTable hover responsive>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Rol</th>
                <th>Pedidos</th>
                <th>Total gastado</th>
                <th>Último pedido</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4" style={{ color: 'var(--text-muted)' }}>
                    No se encontraron clientes con esa búsqueda.
                  </td>
                </tr>
              ) : (
                rows.map((customer) => (
                  <tr key={customer.uid}>
                    <td>
                      <CustomerName>{customer.nombre || 'Sin nombre'}</CustomerName>
                      <br />
                      <TableMeta>{customer.email || '-'}</TableMeta>
                    </td>
                    <td>
                      <RoleBadge $admin={customer.rol === 'admin'}>
                        {customer.rol === 'admin' ? 'Admin' : 'Cliente'}
                      </RoleBadge>
                    </td>
                    <td>{customer.stats.orders}</td>
                    <td>
                      <strong style={{ color: 'var(--btn-primary-strong)' }}>
                        ${customer.stats.spent.toLocaleString('es-AR')}
                      </strong>
                    </td>
                    <td>
                      <TableMeta>
                        {customer.stats.last ? formatDateTime(customer.stats.last) : 'Sin compras'}
                      </TableMeta>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </AdminTable>
        </TableContainer>
      )}
    </div>
  );
};

export default AdminCustomers;

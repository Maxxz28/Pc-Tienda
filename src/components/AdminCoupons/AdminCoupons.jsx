import { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
import { FaPlus, FaSyncAlt, FaTrash } from 'react-icons/fa';
import Spinner from '../Spinner/Spinner';
import { createCoupon, deleteCoupon, updateCoupon } from '../../services/coupons';
import { formatFirebaseError } from '../../utils/firebaseErrors';
import {
  TableContainer,
  AdminTable,
  Actions,
  ActionButton,
} from '../../pages/Admin.styles';
import {
  CouponsHeader,
  CouponForm,
  CouponsError,
  CouponsEmpty,
  CouponCode,
  CouponStatus,
} from './AdminCoupons.styles';

const emptyForm = { codigo: '', tipo: 'porcentaje', valor: '' };

const formatValue = (coupon) => (
  coupon.tipo === 'monto'
    ? `$${coupon.valor.toLocaleString('es-AR')}`
    : `${coupon.valor}%`
);

const AdminCoupons = ({ coupons = [], loading, error, onRefresh }) => {
  const [form, setForm] = useState(emptyForm);
  const [creating, setCreating] = useState(false);
  const [savingId, setSavingId] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'codigo' ? value.toUpperCase() : value,
    }));
  };

  const handleCreate = async (event) => {
    event.preventDefault();

    const codigo = form.codigo.trim();
    const valor = Number(form.valor);

    if (!codigo) {
      toast.error('Ingresá un código de cupón.');
      return;
    }

    if (!valor || valor <= 0) {
      toast.error('El valor del descuento debe ser mayor a 0.');
      return;
    }

    if (form.tipo === 'porcentaje' && valor > 100) {
      toast.error('El porcentaje no puede superar 100%.');
      return;
    }

    setCreating(true);
    try {
      await createCoupon({
        codigo,
        tipo: form.tipo,
        valor,
        activo: true,
      });
      toast.success(`Cupón ${codigo} creado.`);
      setForm(emptyForm);
      onRefresh();
    } catch (err) {
      toast.error(formatFirebaseError(err));
    } finally {
      setCreating(false);
    }
  };

  const handleToggle = async (coupon) => {
    setSavingId(coupon.id);
    try {
      await updateCoupon(coupon.id, { activo: !coupon.activo });
      toast.success(`Cupón ${coupon.codigo} ${coupon.activo ? 'desactivado' : 'activado'}.`);
      onRefresh();
    } catch (err) {
      toast.error(formatFirebaseError(err));
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (coupon) => {
    const result = await Swal.fire({
      title: '¿Eliminar cupón?',
      text: `El cupón ${coupon.codigo} dejará de funcionar.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#dc2626',
    });

    if (!result.isConfirmed) return;

    setSavingId(coupon.id);
    try {
      await deleteCoupon(coupon.id);
      toast.success(`Cupón ${coupon.codigo} eliminado.`);
      onRefresh();
    } catch (err) {
      toast.error(formatFirebaseError(err));
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div>
      <CouponsHeader>
        <div>
          <h3>Cupones de descuento</h3>
          <p>Creá códigos que los clientes pueden usar en el checkout.</p>
        </div>
        <Button variant="secondary" onClick={onRefresh}>
          <FaSyncAlt className="me-2" size={13} /> Actualizar
        </Button>
      </CouponsHeader>

      <CouponForm onSubmit={handleCreate}>
        <Form.Control
          type="text"
          name="codigo"
          value={form.codigo}
          onChange={handleChange}
          placeholder="Código (ej. BIENVENIDO10)"
          aria-label="Código del cupón"
        />
        <Form.Select
          name="tipo"
          value={form.tipo}
          onChange={handleChange}
          aria-label="Tipo de descuento"
        >
          <option value="porcentaje">Porcentaje (%)</option>
          <option value="monto">Monto fijo ($)</option>
        </Form.Select>
        <Form.Control
          type="number"
          name="valor"
          value={form.valor}
          onChange={handleChange}
          placeholder="Valor"
          min="0"
          aria-label="Valor del descuento"
        />
        <Button type="submit" variant="primary" disabled={creating}>
          {creating ? <Spinner size={16} /> : <><FaPlus size={13} className="me-2" /> Crear cupón</>}
        </Button>
      </CouponForm>

      {loading ? (
        <Spinner center size={34} label="Cargando cupones..." />
      ) : error ? (
        <CouponsError>
          <p>{error}</p>
          <Button variant="primary" size="sm" onClick={onRefresh}>Reintentar</Button>
        </CouponsError>
      ) : coupons.length === 0 ? (
        <CouponsEmpty>
          <h4>Todavía no hay cupones</h4>
          <p>Creá el primero con el formulario de arriba.</p>
        </CouponsEmpty>
      ) : (
        <TableContainer>
          <AdminTable hover responsive>
            <thead>
              <tr>
                <th>Código</th>
                <th>Tipo</th>
                <th>Descuento</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((coupon) => (
                <tr key={coupon.id}>
                  <td><CouponCode>{coupon.codigo}</CouponCode></td>
                  <td>{coupon.tipo === 'monto' ? 'Monto fijo' : 'Porcentaje'}</td>
                  <td><strong style={{ color: 'var(--btn-primary-strong)' }}>{formatValue(coupon)}</strong></td>
                  <td>
                    <CouponStatus $active={coupon.activo}>
                      {coupon.activo ? 'Activo' : 'Inactivo'}
                    </CouponStatus>
                  </td>
                  <td>
                    <Actions>
                      <Button
                        size="sm"
                        variant={coupon.activo ? 'outline-secondary' : 'outline-success'}
                        onClick={() => handleToggle(coupon)}
                        disabled={savingId === coupon.id}
                      >
                        {coupon.activo ? 'Desactivar' : 'Activar'}
                      </Button>
                      <ActionButton
                        type="button"
                        $variant="delete"
                        title="Eliminar cupón"
                        aria-label={`Eliminar cupón ${coupon.codigo}`}
                        onClick={() => handleDelete(coupon)}
                        disabled={savingId === coupon.id}
                      >
                        <FaTrash size={15} />
                      </ActionButton>
                    </Actions>
                  </td>
                </tr>
              ))}
            </tbody>
          </AdminTable>
        </TableContainer>
      )}
    </div>
  );
};

export default AdminCoupons;

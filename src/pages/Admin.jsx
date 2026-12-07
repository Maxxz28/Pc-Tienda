import { useContext, useEffect, useMemo, useState } from 'react';
import { AuthContext } from '../context/auth';
import { Button, Pagination as BsPagination } from 'react-bootstrap';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
import {
  FaPlus,
  FaSearch,
  FaChevronLeft,
  FaChevronRight,
  FaPencilAlt,
  FaTrash,
  FaDatabase,
  FaExclamationTriangle,
  FaFileCsv,
  FaBoxOpen,
  FaClipboardList,
} from 'react-icons/fa';
import Spinner from '../components/Spinner/Spinner';
import ProductFormModal from '../components/ProductFormModal/ProductFormModal';
import AdminOrders from '../components/AdminOrders/AdminOrders';
import Seo from '../components/Seo/Seo';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  seedProducts,
} from '../services/products';
import {
  decrementStockForOrder,
  getAllOrders,
  ORDER_STATUSES,
  updateOrder,
} from '../services/orders';
import { formatFirebaseError } from '../utils/firebaseErrors';
import { downloadCsv } from '../utils/csv';
import {
  AdminContainer,
  AdminHeader,
  AdminStats,
  AdminStat,
  StatValue,
  StatLabel,
  AdminToolbar,
  SearchWrapper,
  AdminError,
  AdminEmpty,
  EmptyActions,
  TableContainer,
  AdminTable,
  TableImg,
  TableMeta,
  StockBadge,
  Actions,
  ActionButton,
  AdminPagination,
  PaginationButtons,
  AdminTabs,
  TabButton,
} from './Admin.styles';

const PRODUCTS_PER_PAGE = 6;

const swalTheme = {
  background: 'var(--card-bg)',
  color: 'var(--text-color)',
  confirmButtonColor: 'var(--btn-primary)',
};

const Admin = () => {
  const { user } = useContext(AuthContext);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [refreshToken, setRefreshToken] = useState(0);

  const [searchTerm, setSearchTerm] = useState('');
  const [pageState, setPageState] = useState({ term: '', page: 1 });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [seeding, setSeeding] = useState(false);

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState(null);
  const [savingOrderId, setSavingOrderId] = useState(null);
  const [activeTab, setActiveTab] = useState('productos');

  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      setLoading(true);
      setLoadError(null);
      try {
        const data = await getProducts();
        if (!cancelled) setProducts(data);
      } catch (error) {
        if (!cancelled) setLoadError(formatFirebaseError(error));
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadProducts();
    return () => { cancelled = true; };
  }, [refreshToken]);

  useEffect(() => {
    let cancelled = false;

    const loadOrders = async () => {
      setOrdersLoading(true);
      setOrdersError(null);
      try {
        const data = await getAllOrders();
        if (!cancelled) setOrders(data);
      } catch (error) {
        if (!cancelled) setOrdersError(formatFirebaseError(error));
      } finally {
        if (!cancelled) setOrdersLoading(false);
      }
    };

    loadOrders();
    return () => { cancelled = true; };
  }, [refreshToken]);

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return products;

    return products.filter((product) =>
      product.title.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term) ||
      (product.subcategory || '').toLowerCase().includes(term)
    );
  }, [products, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE));
  const currentPage = pageState.term === searchTerm ? pageState.page : 1;
  const safePage = Math.min(currentPage, totalPages);
  const indexOfFirstItem = (safePage - 1) * PRODUCTS_PER_PAGE;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfFirstItem + PRODUCTS_PER_PAGE);

  const goToPage = (page) => setPageState({ term: searchTerm, page });

  const refresh = () => setRefreshToken((token) => token + 1);

  const openCreateModal = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;
    setModalOpen(false);
    setEditingProduct(null);
  };

  const handleSave = async (payload) => {
    setSaving(true);
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, payload);
        toast.success('Producto actualizado correctamente.');
      } else {
        await createProduct(payload);
        toast.success('Producto agregado al catálogo.');
      }
      setModalOpen(false);
      setEditingProduct(null);
      refresh();
    } catch (error) {
      toast.error(formatFirebaseError(error));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product) => {
    const result = await Swal.fire({
      title: '¿Eliminar producto?',
      text: `Estás a punto de eliminar "${product.title}". Esta acción no se puede deshacer.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      ...swalTheme,
      confirmButtonColor: '#dc2626',
    });

    if (!result.isConfirmed) return;

    setDeletingId(product.id);
    try {
      await deleteProduct(product.id);
      toast.success(`"${product.title}" fue eliminado.`);
      refresh();
    } catch (error) {
      toast.error(formatFirebaseError(error));
    } finally {
      setDeletingId(null);
    }
  };

  const handleSeed = async () => {
    const result = await Swal.fire({
      title: 'Importar catálogo inicial',
      text: 'Se van a cargar los 40 productos de ejemplo en Firestore. ¿Continuar?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sí, importar',
      cancelButtonText: 'Cancelar',
      ...swalTheme,
    });

    if (!result.isConfirmed) return;

    setSeeding(true);
    try {
      const count = await seedProducts();
      toast.success(`Se importaron ${count} productos al catálogo.`);
      refresh();
    } catch (error) {
      toast.error(formatFirebaseError(error));
    } finally {
      setSeeding(false);
    }
  };

  const outOfStock = products.filter((product) => product.stock === 0).length;
  const pendingOrders = orders.filter((order) => order.estado === 'pendiente').length;
  const validOrders = orders.filter((order) => order.estado !== 'cancelado');
  const totalRevenue = validOrders.reduce((acc, order) => acc + order.total, 0);

  const now = new Date();
  const monthlyRevenue = validOrders
    .filter((order) => order.creadoEn
      && order.creadoEn.getMonth() === now.getMonth()
      && order.creadoEn.getFullYear() === now.getFullYear())
    .reduce((acc, order) => acc + order.total, 0);

  const formatCurrency = (value) => `$${value.toLocaleString('es-AR')}`;

  const handleExportProducts = () => {
    downloadCsv(
      'productos-pc-tienda.csv',
      ['ID', 'Producto', 'Categoría', 'Subcategoría', 'Precio', 'Stock'],
      products.map((product) => [
        product.id,
        product.title,
        product.category,
        product.subcategory || '',
        product.price,
        product.stock,
      ])
    );
  };

  const handleOrderStatusChange = async (order, nextStatus) => {
    setSavingOrderId(order.id);

    try {
      const updates = { estado: nextStatus };

      // La primera vez que un pedido pasa a "Enviado", descontamos el stock.
      if (nextStatus === 'enviado' && !order.stockDescontado) {
        await decrementStockForOrder(order);
        updates.stockDescontado = true;
      }

      await updateOrder(order.id, updates);

      const label = ORDER_STATUSES.find((status) => status.id === nextStatus)?.label || nextStatus;
      toast.success(`Pedido #${order.id.slice(0, 8).toUpperCase()} actualizado a "${label}".`);

      setOrders((prev) => prev.map((item) => (
        item.id === order.id
          ? { ...item, ...updates, actualizadoEn: new Date() }
          : item
      )));

      if (updates.stockDescontado) refresh();
    } catch (error) {
      toast.error(formatFirebaseError(error));
    } finally {
      setSavingOrderId(null);
    }
  };

  return (
    <AdminContainer>
      <Seo title="Panel de Administración" description="Gestión del catálogo de productos de PC-Tienda." />

      <AdminHeader>
        <div>
          <h2>Panel de Administración</h2>
          <p>Gestioná el catálogo completo de la tienda. Sesión: <strong>{user?.name}</strong></p>
        </div>

        <div className="d-flex gap-2 flex-wrap">
          <Button
            variant="secondary"
            className="d-inline-flex align-items-center gap-2 text-nowrap"
            onClick={handleExportProducts}
            disabled={products.length === 0}
          >
            <FaFileCsv size={14} /> Exportar catálogo
          </Button>
          <Button variant="primary" className="d-inline-flex align-items-center gap-2 text-nowrap" onClick={openCreateModal}>
            <FaPlus size={14} /> Agregar producto
          </Button>
        </div>
      </AdminHeader>

      <AdminStats>
        <AdminStat>
          <StatValue>{products.length}</StatValue>
          <StatLabel>Productos</StatLabel>
        </AdminStat>
        <AdminStat>
          <StatValue>{outOfStock}</StatValue>
          <StatLabel>Sin stock</StatLabel>
        </AdminStat>
        <AdminStat>
          <StatValue>{orders.length}</StatValue>
          <StatLabel>Pedidos</StatLabel>
        </AdminStat>
        <AdminStat>
          <StatValue>{pendingOrders}</StatValue>
          <StatLabel>Pendientes</StatLabel>
        </AdminStat>
        <AdminStat>
          <StatValue>{formatCurrency(totalRevenue)}</StatValue>
          <StatLabel>Ventas totales</StatLabel>
        </AdminStat>
        <AdminStat>
          <StatValue>{formatCurrency(monthlyRevenue)}</StatValue>
          <StatLabel>Ventas del mes</StatLabel>
        </AdminStat>
      </AdminStats>

      <AdminTabs>
        <TabButton
          type="button"
          $active={activeTab === 'productos'}
          onClick={() => setActiveTab('productos')}
        >
          <FaBoxOpen size={14} /> Productos <span>{products.length}</span>
        </TabButton>
        <TabButton
          type="button"
          $active={activeTab === 'pedidos'}
          onClick={() => setActiveTab('pedidos')}
        >
          <FaClipboardList size={14} /> Pedidos <span>{orders.length}</span>
        </TabButton>
      </AdminTabs>

      {activeTab === 'productos' ? (
        <>
          <AdminToolbar>
            <SearchWrapper>
              <FaSearch size={14} />
              <input
                type="search"
                placeholder="Buscar por nombre o categoría..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Buscar productos"
              />
            </SearchWrapper>
          </AdminToolbar>

          {loading ? (
        <Spinner center size={38} label="Cargando productos..." />
      ) : loadError ? (
        <AdminError>
          <FaExclamationTriangle size={20} />
          <div>
            <strong>No se pudo cargar el catálogo.</strong>
            <p>{loadError}</p>
          </div>
          <Button variant="primary" className="ms-auto" onClick={refresh}>Reintentar</Button>
        </AdminError>
      ) : products.length === 0 ? (
        <AdminEmpty>
          <FaDatabase size={38} />
          <h3>Todavía no hay productos en Firestore</h3>
          <p>Podés importar el catálogo de ejemplo o crear tu primer producto manualmente.</p>
          <EmptyActions>
            <Button variant="primary" onClick={handleSeed} disabled={seeding}>
              {seeding ? <Spinner size={18} label="Importando..." /> : 'Importar catálogo inicial (40 productos)'}
            </Button>
            <Button variant="secondary" onClick={openCreateModal}>Crear producto</Button>
          </EmptyActions>
        </AdminEmpty>
      ) : (
        <>
          <TableContainer>
            <AdminTable hover responsive>
              <thead>
                <tr>
                  <th>Imagen</th>
                  <th>Producto</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.length > 0 ? currentItems.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <TableImg src={product.image} alt={product.title} />
                    </td>
                    <td>
                      <strong>{product.title}</strong>
                      <br />
                      <TableMeta>
                        {product.category}{product.subcategory ? ` / ${product.subcategory}` : ''}
                      </TableMeta>
                    </td>
                    <td><strong style={{ color: 'var(--btn-primary)' }}>${product.price.toLocaleString('es-AR')}</strong></td>
                    <td>
                      <StockBadge $out={product.stock === 0}>{product.stock}</StockBadge>
                    </td>
                    <td>
                      <Actions>
                        <ActionButton
                          type="button"
                          title="Editar producto"
                          aria-label={`Editar ${product.title}`}
                          onClick={() => openEditModal(product)}
                        >
                          <FaPencilAlt size={15} />
                        </ActionButton>
                        <ActionButton
                          type="button"
                          $variant="delete"
                          title="Eliminar producto"
                          aria-label={`Eliminar ${product.title}`}
                          onClick={() => handleDelete(product)}
                          disabled={deletingId === product.id}
                        >
                          {deletingId === product.id ? <Spinner size={16} /> : <FaTrash size={15} />}
                        </ActionButton>
                      </Actions>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="5" className="text-center py-4" style={{ color: 'var(--text-muted)' }}>
                      No se encontraron productos para "{searchTerm}".
                    </td>
                  </tr>
                )}
              </tbody>
            </AdminTable>
          </TableContainer>

          {totalPages > 1 && (
            <AdminPagination>
              <span>
                Página {safePage} de {totalPages} · {filteredProducts.length} productos
              </span>
              <PaginationButtons>
                <BsPagination className="mb-0">
                  <BsPagination.Item
                    onClick={() => goToPage(Math.max(1, safePage - 1))}
                    disabled={safePage === 1}
                    aria-label="Página anterior"
                  >
                    <FaChevronLeft size={12} />
                  </BsPagination.Item>
                  <BsPagination.Item
                    onClick={() => goToPage(Math.min(totalPages, safePage + 1))}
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
        </>
      ) : (
        <AdminOrders
          orders={orders}
          loading={ordersLoading}
          error={ordersError}
          savingId={savingOrderId}
          onStatusChange={handleOrderStatusChange}
          onRefresh={refresh}
        />
      )}

      <ProductFormModal
        key={`${modalOpen ? 'open' : 'closed'}-${editingProduct?.id ?? 'new'}`}
        open={modalOpen}
        mode={editingProduct ? 'edit' : 'create'}
        initialProduct={editingProduct}
        saving={saving}
        onClose={closeModal}
        onSubmit={handleSave}
      />
    </AdminContainer>
  );
};

export default Admin;

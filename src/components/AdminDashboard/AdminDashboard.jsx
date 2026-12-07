import { useMemo } from 'react';
import { FaChartLine, FaShoppingBag, FaStar, FaUsers } from 'react-icons/fa';
import {
  DashboardGrid,
  Panel,
  PanelHeader,
  KpiGrid,
  Kpi,
  KpiIcon,
  KpiValue,
  KpiLabel,
  BarChart,
  BarColumn,
  BarTrack,
  Bar,
  BarLabel,
  BarValue,
  RankList,
  RankRow,
  RankInfo,
  RankName,
  RankUnits,
  RankTrack,
  RankBar,
  EmptyNote,
} from './AdminDashboard.styles';

const formatCurrency = (value) => `$${Math.round(value).toLocaleString('es-AR')}`;

const AdminDashboard = ({ products = [], orders = [], customers = [], reviews = [] }) => {
  const validOrders = useMemo(
    () => orders.filter((order) => order.estado !== 'cancelado'),
    [orders]
  );

  const totalRevenue = validOrders.reduce((acc, order) => acc + order.total, 0);
  const ticketAverage = validOrders.length ? totalRevenue / validOrders.length : 0;
  const unitsSold = validOrders.reduce(
    (acc, order) => acc + order.items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0),
    0
  );
  const averageRating = reviews.length
    ? reviews.reduce((acc, review) => acc + (Number(review.rating) || 0), 0) / reviews.length
    : 0;

  const months = useMemo(() => {
    const now = new Date();
    const list = [];

    for (let index = 5; index >= 0; index -= 1) {
      const date = new Date(now.getFullYear(), now.getMonth() - index, 1);
      list.push({
        key: `${date.getFullYear()}-${date.getMonth()}`,
        label: date.toLocaleDateString('es-AR', { month: 'short' }),
        total: 0,
      });
    }

    validOrders.forEach((order) => {
      if (!order.creadoEn) return;
      const key = `${order.creadoEn.getFullYear()}-${order.creadoEn.getMonth()}`;
      const month = list.find((item) => item.key === key);
      if (month) month.total += order.total;
    });

    return list;
  }, [validOrders]);

  const maxMonth = Math.max(...months.map((month) => month.total), 1);

  const topProducts = useMemo(() => {
    const map = {};

    validOrders.forEach((order) => {
      order.items.forEach((item) => {
        const key = item.id || item.title;
        if (!key) return;
        if (!map[key]) {
          map[key] = { id: key, title: item.title, quantity: 0, revenue: 0 };
        }
        map[key].quantity += Number(item.quantity) || 0;
        map[key].revenue += (Number(item.price) || 0) * (Number(item.quantity) || 0);
      });
    });

    return Object.values(map)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);
  }, [validOrders]);

  const maxUnits = Math.max(...topProducts.map((product) => product.quantity), 1);

  return (
    <>
      <KpiGrid>
        <Kpi>
          <KpiIcon><FaShoppingBag /></KpiIcon>
          <KpiValue>{validOrders.length}</KpiValue>
          <KpiLabel>Ventas confirmadas</KpiLabel>
        </Kpi>
        <Kpi>
          <KpiIcon><FaChartLine /></KpiIcon>
          <KpiValue>{formatCurrency(ticketAverage)}</KpiValue>
          <KpiLabel>Ticket promedio</KpiLabel>
        </Kpi>
        <Kpi>
          <KpiIcon><FaUsers /></KpiIcon>
          <KpiValue>{customers.length}</KpiValue>
          <KpiLabel>Clientes registrados</KpiLabel>
        </Kpi>
        <Kpi>
          <KpiIcon><FaStar /></KpiIcon>
          <KpiValue>{averageRating ? averageRating.toFixed(1) : '—'}</KpiValue>
          <KpiLabel>{reviews.length} reseñas · {unitsSold} u. vendidas</KpiLabel>
        </Kpi>
      </KpiGrid>

      <DashboardGrid>
        <Panel>
          <PanelHeader>
            <h3>Ventas de los últimos 6 meses</h3>
            <span>{formatCurrency(totalRevenue)} en total</span>
          </PanelHeader>

          {validOrders.length === 0 ? (
            <EmptyNote>Todavía no hay ventas para graficar.</EmptyNote>
          ) : (
            <BarChart>
              {months.map((month) => (
                <BarColumn key={month.key}>
                  <BarValue>{month.total > 0 ? formatCurrency(month.total) : ''}</BarValue>
                  <BarTrack>
                    <Bar $height={(month.total / maxMonth) * 100} />
                  </BarTrack>
                  <BarLabel>{month.label}</BarLabel>
                </BarColumn>
              ))}
            </BarChart>
          )}
        </Panel>

        <Panel>
          <PanelHeader>
            <h3>Productos más vendidos</h3>
            <span>{products.length} productos en catálogo</span>
          </PanelHeader>

          {topProducts.length === 0 ? (
            <EmptyNote>Todavía no hay productos vendidos.</EmptyNote>
          ) : (
            <RankList>
              {topProducts.map((product, index) => (
                <RankRow key={product.id}>
                  <RankInfo>
                    <RankName>{index + 1}. {product.title}</RankName>
                    <RankUnits>{product.quantity} u. · {formatCurrency(product.revenue)}</RankUnits>
                  </RankInfo>
                  <RankTrack>
                    <RankBar $width={(product.quantity / maxUnits) * 100} />
                  </RankTrack>
                </RankRow>
              ))}
            </RankList>
          )}
        </Panel>
      </DashboardGrid>
    </>
  );
};

export default AdminDashboard;

import { useState } from 'react';
import { Button } from 'react-bootstrap';
import { CountContainer, CountControls, CountButton, CountValue } from './ItemCount.styles';

const ItemCount = ({ stock, initial = 1, onAdd }) => {
  const [count, setCount] = useState(initial);

  const increment = () => {
    if (count < stock) setCount(count + 1);
  };

  const decrement = () => {
    if (count > 1) setCount(count - 1);
  };

  return (
    <CountContainer>
      <CountControls>
        <CountButton type="button" onClick={decrement} disabled={count <= 1} aria-label="Quitar una unidad">
          -
        </CountButton>
        <CountValue>{count}</CountValue>
        <CountButton type="button" onClick={increment} disabled={count >= stock} aria-label="Agregar una unidad">
          +
        </CountButton>
      </CountControls>
      <Button variant="primary" className="w-100" onClick={() => onAdd(count)} disabled={stock === 0}>
        {stock === 0 ? 'Sin stock' : 'Agregar al carrito'}
      </Button>
    </CountContainer>
  );
};

export default ItemCount;

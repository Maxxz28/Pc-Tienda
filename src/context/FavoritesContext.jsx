import { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { AuthContext } from './auth';
import { FavoritesContext } from './favorites';
import {
  addFavorite,
  getUserFavorites,
  removeFavorite,
} from '../services/favorites';

export const FavoritesProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [favorites, setFavorites] = useState([]);
  const [loadedUid, setLoadedUid] = useState(null);

  useEffect(() => {
    if (!user?.uid) return undefined;

    let cancelled = false;

    getUserFavorites(user.uid)
      .then((ids) => {
        if (cancelled) return;
        setFavorites(ids);
        setLoadedUid(user.uid);
      })
      .catch((error) => {
        console.error('No se pudieron cargar los favoritos:', error);
        if (!cancelled) {
          setFavorites([]);
          setLoadedUid(user.uid);
        }
      });

    return () => { cancelled = true; };
  }, [user?.uid]);

  // Si cambia la sesión, no mostramos los favoritos del usuario anterior.
  const activeFavorites = useMemo(
    () => {
      if (!user?.uid || loadedUid !== user.uid) return [];
      return favorites;
    },
    [user, loadedUid, favorites]
  );
  const loading = Boolean(user?.uid) && loadedUid !== user?.uid;

  const isFavorite = useCallback(
    (productId) => activeFavorites.includes(productId),
    [activeFavorites]
  );

  const toggleFavorite = async (product) => {
    if (!user?.uid) {
      toast.info('Iniciá sesión para guardar tus favoritos.');
      return false;
    }

    const wasFavorite = activeFavorites.includes(product.id);
    const nextFavorites = wasFavorite
      ? activeFavorites.filter((id) => id !== product.id)
      : [...activeFavorites, product.id];

    // Actualización optimista: la interfaz responde al instante.
    setFavorites(nextFavorites);

    try {
      if (wasFavorite) {
        await removeFavorite(user.uid, product.id);
        toast.success(`"${product.title}" salió de tus favoritos.`);
      } else {
        await addFavorite(user.uid, product.id);
        toast.success(`"${product.title}" se guardó en tus favoritos.`);
      }
      return true;
    } catch (error) {
      console.error('No se pudo actualizar el favorito:', error);
      setFavorites(activeFavorites);
      toast.error('No se pudo actualizar tus favoritos. Probá de nuevo.');
      return false;
    }
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites: activeFavorites,
        loading,
        count: activeFavorites.length,
        isFavorite,
        toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

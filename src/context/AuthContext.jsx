import { useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../services/firebase';
import { createUserProfile, getUserProfile } from '../services/users';
import { formatFirebaseError } from '../utils/firebaseErrors';
import { AuthContext } from './auth';

const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*[\d\W]).{8,}$/;

const buildUser = (firebaseUser, profile) => ({
  uid: firebaseUser.uid,
  name: profile?.nombre || firebaseUser.displayName || firebaseUser.email,
  email: firebaseUser.email,
  role: profile?.rol || 'user',
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(auth));

  useEffect(() => {
    if (!auth) return undefined;

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const profile = await getUserProfile(firebaseUser.uid);
        setUser(buildUser(firebaseUser, profile));
      } catch (error) {
        // Si falla la lectura del perfil, igual dejamos entrar al usuario
        // con el rol mínimo para no bloquear la sesión.
        console.error('No se pudo leer el perfil del usuario:', error);
        setUser(buildUser(firebaseUser, null));
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const register = async (email, username, password) => {
    if (!PASSWORD_REGEX.test(password)) {
      return {
        success: false,
        error: 'La contraseña debe tener al menos 8 caracteres, una mayúscula y un número o símbolo.',
      };
    }

    try {
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await updateProfile(credential.user, { displayName: username });

      try {
        await createUserProfile(credential.user.uid, { nombre: username, email: email.trim() });
      } catch (error) {
        console.error('No se pudo crear el documento del usuario:', error);
      }

      setUser({
        uid: credential.user.uid,
        name: username,
        email: credential.user.email,
        role: 'user',
      });

      return { success: true };
    } catch (error) {
      return { success: false, error: formatFirebaseError(error) };
    }
  };

  const login = async (email, password) => {
    try {
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);

      // Dejamos la sesión lista antes de responder para evitar redirecciones.
      let profile = null;
      try {
        profile = await getUserProfile(credential.user.uid);
      } catch (error) {
        console.error('No se pudo leer el perfil del usuario:', error);
      }

      setUser(buildUser(credential.user, profile));

      return { success: true };
    } catch (error) {
      return { success: false, error: formatFirebaseError(error) };
    }
  };

  const resetPassword = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email.trim());
      return { success: true };
    } catch (error) {
      // No revelamos si el correo existe o no: la respuesta es la misma
      // para evitar que se puedan enumerar cuentas desde el formulario.
      if (error.code === 'auth/user-not-found') {
        return { success: true };
      }
      return { success: false, error: formatFirebaseError(error) };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        login,
        register,
        resetPassword,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

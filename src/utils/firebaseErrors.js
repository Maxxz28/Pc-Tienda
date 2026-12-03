const FIREBASE_ERROR_MESSAGES = {
  // Authentication
  'auth/invalid-credential': 'Correo o contraseña incorrectos.',
  'auth/wrong-password': 'Correo o contraseña incorrectos.',
  'auth/user-not-found': 'No existe una cuenta con ese correo.',
  'auth/invalid-email': 'El correo no tiene un formato válido.',
  'auth/email-already-in-use': 'Ese correo ya está registrado.',
  'auth/weak-password': 'La contraseña es demasiado débil.',
  'auth/too-many-requests': 'Demasiados intentos. Esperá unos minutos y volvé a probar.',
  'auth/network-request-failed': 'Sin conexión. Revisá tu internet e intentá de nuevo.',
  'auth/user-disabled': 'Esta cuenta fue deshabilitada.',
  'auth/operation-not-allowed': 'El método de acceso con email/contraseña no está habilitado en Firebase.',
  'auth/configuration-not-found': 'La autenticación no está configurada en Firebase. Entrá a Authentication → Sign-in method y habilitá Correo electrónico/contraseña.',
  'auth/requires-recent-login': 'Volvé a iniciar sesión para continuar.',

  // Firestore
  'permission-denied': 'No tenés permisos para realizar esta acción. Verificá las reglas de Firestore.',
  unavailable: 'No se pudo conectar con la base de datos. Revisá tu conexión.',
  'not-found': 'El recurso que buscás no existe.',
  'failed-precondition': 'La operación no se pudo completar. Puede faltar un índice en Firestore.',
  'resource-exhausted': 'Se superó el límite de la base de datos. Intentá más tarde.',
  'deadline-exceeded': 'La operación tardó demasiado. Intentá de nuevo.',
  'invalid-argument': 'Los datos enviados no son válidos.',
};

export const formatFirebaseError = (error) => {
  if (!error) return 'Ocurrió un error inesperado.';
  return FIREBASE_ERROR_MESSAGES[error.code] || error.message || 'Ocurrió un error inesperado.';
};

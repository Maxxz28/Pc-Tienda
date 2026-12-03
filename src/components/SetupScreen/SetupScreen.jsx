import { missingFirebaseKeys } from '../../services/firebase';
import { SetupWrapper, SetupCard, SetupSteps, SetupMissing } from './SetupScreen.styles';

const SetupScreen = () => {
  return (
    <SetupWrapper>
      <SetupCard>
        <h1>Configurá Firebase para continuar</h1>
        <p>
          La aplicación usa <strong>Firebase Authentication</strong> y <strong>Firestore</strong>.
          Todavía no encontré las credenciales en el archivo <code>.env.local</code>.
        </p>

        <SetupSteps>
          <li>
            Entrá a <a href="https://console.firebase.google.com/" target="_blank" rel="noreferrer">console.firebase.google.com</a> y creá un proyecto.
          </li>
          <li>
            En <em>Compilación → Authentication</em>, habilitá el proveedor <strong>Correo electrónico/contraseña</strong>.
          </li>
          <li>
            En <em>Compilación → Firestore Database</em>, creá la base de datos y pegá las reglas de <code>firestore.rules</code>.
          </li>
          <li>
            En <em>Configuración del proyecto → Tus apps</em>, registrá una app web y copiá el objeto <code>firebaseConfig</code>.
          </li>
          <li>
            Copiá <code>.env.example</code> como <code>.env.local</code> y completá cada valor:
            <pre>{`VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...`}</pre>
          </li>
          <li>
            Reiniciá el servidor con <code>npm run dev</code> (Vite solo lee las variables al arrancar).
          </li>
        </SetupSteps>

        <SetupMissing>
          <strong>Variables faltantes:</strong>
          <ul>
            {missingFirebaseKeys.map((key) => (
              <li key={key}><code>{key}</code></li>
            ))}
          </ul>
        </SetupMissing>
      </SetupCard>
    </SetupWrapper>
  );
};

export default SetupScreen;

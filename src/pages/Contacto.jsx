import { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import Swal from 'sweetalert2';
import Seo from '../components/Seo/Seo';
import { ContactWrapper, ContactCard } from './Contacto.styles';

const Contacto = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Por favor, completa todos los campos.',
        background: 'var(--card-bg)',
        color: 'var(--text-color)',
        confirmButtonColor: 'var(--btn-primary)',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Endpoint de Formspree para recibir las consultas del formulario.
      const formspreeUrl = 'https://formspree.io/f/xppqdlgg';

      if (formspreeUrl) {
        const response = await fetch(formspreeUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          throw new Error('No se pudo enviar el formulario');
        }
      } else {
        // Si no hay URL, solo simulamos un delay de 1 segundo
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }

      Swal.fire({
        icon: 'success',
        title: '¡Mensaje Enviado!',
        text: 'Hemos recibido tu consulta y te responderemos al correo proporcionado.',
        background: 'var(--card-bg)',
        color: 'var(--text-color)',
        confirmButtonColor: 'var(--btn-primary)',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Hubo un problema',
        text: 'No pudimos enviar tu mensaje. Intenta nuevamente más tarde.',
        background: 'var(--card-bg)',
        color: 'var(--text-color)',
        confirmButtonColor: 'var(--btn-primary)',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ContactWrapper>
      <Seo
        title="Contacto"
        description="Contactate con PC-Tienda para consultas sobre productos, envíos y soporte técnico."
      />
      <ContactCard>
        <h2>Contáctanos</h2>
        <p>¿Tienes alguna duda o consulta? Escríbenos y te responderemos pronto.</p>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-4" controlId="name">
            <Form.Label className="fw-bold">Nombre</Form.Label>
            <Form.Control
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="email">
            <Form.Label className="fw-bold">Correo Electrónico</Form.Label>
            <Form.Control
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="message">
            <Form.Label className="fw-bold">Mensaje</Form.Label>
            <Form.Control
              as="textarea"
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
          </Form.Group>

          <Button type="submit" variant="primary" className="w-100 py-2" disabled={isSubmitting}>
            {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
          </Button>
        </Form>
      </ContactCard>
    </ContactWrapper>
  );
};

export default Contacto;

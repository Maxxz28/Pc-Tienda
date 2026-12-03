import { useRef, useState } from 'react';
import { Modal, Form, Button, Row, Col } from 'react-bootstrap';
import { FaTimes, FaUpload, FaRegImage } from 'react-icons/fa';
import Spinner from '../Spinner/Spinner';
import { fileToCompressedDataUrl } from '../../utils/image';
import {
  FieldError,
  ImageUploadRow,
  FileUploadBtn,
  RemoveImageBtn,
  ImagePreview,
  PreviewEmpty,
} from './ProductFormModal.styles';

const SUB_CATEGORIES = {
  perifericos: [
    { id: 'mouse', name: 'Mouses' },
    { id: 'teclados', name: 'Teclados' },
    { id: 'auriculares', name: 'Auriculares' },
  ],
  componentes: [
    { id: 'fuentes', name: 'Fuentes de Poder' },
    { id: 'ram', name: 'Memorias RAM' },
    { id: 'almacenamiento', name: 'Discos y SSD' },
  ],
  monitores: [],
};

const EMPTY_FORM = {
  title: '',
  price: '',
  stock: '',
  category: 'perifericos',
  subcategory: '',
  description: '',
  image: '',
};

const validate = (form) => {
  const errors = {};

  if (!form.title.trim() || form.title.trim().length < 3) {
    errors.title = 'El nombre es obligatorio (mínimo 3 caracteres).';
  }

  const price = Number(form.price);
  if (form.price === '' || Number.isNaN(price) || price <= 0) {
    errors.price = 'El precio debe ser mayor a 0.';
  }

  const stock = Number(form.stock);
  if (form.stock === '' || Number.isNaN(stock) || !Number.isInteger(stock) || stock < 0) {
    errors.stock = 'El stock debe ser un número entero mayor o igual a 0.';
  }

  if (!form.category) {
    errors.category = 'Seleccioná una categoría.';
  }

  if (!form.description.trim() || form.description.trim().length < 10) {
    errors.description = 'La descripción es obligatoria (mínimo 10 caracteres).';
  }

  if (!form.image.trim()) {
    errors.image = 'Agregá una imagen (archivo o URL).';
  }

  return errors;
};

const buildInitialForm = (mode, product) => {
  if (mode !== 'edit' || !product) return { ...EMPTY_FORM };

  return {
    title: product.title ?? '',
    price: String(product.price ?? ''),
    stock: String(product.stock ?? ''),
    category: product.category ?? 'perifericos',
    subcategory: product.subcategory ?? '',
    description: product.description ?? '',
    image: product.image ?? '',
  };
};

const ProductFormModal = ({ open, mode, initialProduct, saving, onClose, onSubmit }) => {
  const [form, setForm] = useState(() => buildInitialForm(mode, initialProduct));
  const [errors, setErrors] = useState({});
  const [imageError, setImageError] = useState('');
  const [processingImage, setProcessingImage] = useState(false);
  const fileInputRef = useRef(null);

  const updateField = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'category') {
        const allowed = SUB_CATEGORIES[value] || [];
        if (!allowed.some((sub) => sub.id === next.subcategory)) {
          next.subcategory = '';
        }
      }
      return next;
    });
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImageError('');
    setProcessingImage(true);
    try {
      const dataUrl = await fileToCompressedDataUrl(file);
      setForm((prev) => ({ ...prev, image: dataUrl }));
      setErrors((prev) => ({ ...prev, image: undefined }));
    } catch (error) {
      setImageError(error.message);
    } finally {
      setProcessingImage(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    onSubmit({
      title: form.title.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
      category: form.category,
      subcategory: form.subcategory || null,
      description: form.description.trim(),
      image: form.image.trim(),
    });
  };

  const subCategories = SUB_CATEGORIES[form.category] || [];

  return (
    <Modal
      show={open}
      onHide={onClose}
      centered
      size="lg"
      backdrop="static"
      keyboard={!saving}
      aria-labelledby="product-modal-title"
    >
      <Form id="product-form" onSubmit={handleSubmit} noValidate>
        <Modal.Header closeButton={!saving}>
          <Modal.Title id="product-modal-title" as="h2" className="h4 mb-0">
            {mode === 'edit' ? 'Editar producto' : 'Agregar producto'}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3" controlId="modal-title">
            <Form.Label className="fw-bold">Nombre del producto *</Form.Label>
            <Form.Control
              type="text"
              value={form.title}
              onChange={(e) => updateField('title', e.target.value)}
              placeholder="Ej: Teclado mecánico Redragon"
              isInvalid={Boolean(errors.title)}
            />
            <Form.Control.Feedback type="invalid">{errors.title}</Form.Control.Feedback>
          </Form.Group>

          <Row className="g-3">
            <Col md={6}>
              <Form.Group className="mb-3" controlId="modal-price">
                <Form.Label className="fw-bold">Precio (ARS) *</Form.Label>
                <Form.Control
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => updateField('price', e.target.value)}
                  placeholder="Ej: 45000"
                  isInvalid={Boolean(errors.price)}
                />
                <Form.Control.Feedback type="invalid">{errors.price}</Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3" controlId="modal-stock">
                <Form.Label className="fw-bold">Stock *</Form.Label>
                <Form.Control
                  type="number"
                  min="0"
                  step="1"
                  value={form.stock}
                  onChange={(e) => updateField('stock', e.target.value)}
                  placeholder="Ej: 10"
                  isInvalid={Boolean(errors.stock)}
                />
                <Form.Control.Feedback type="invalid">{errors.stock}</Form.Control.Feedback>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3" controlId="modal-category">
                <Form.Label className="fw-bold">Categoría *</Form.Label>
                <Form.Select
                  value={form.category}
                  onChange={(e) => updateField('category', e.target.value)}
                >
                  <option value="perifericos">Periféricos</option>
                  <option value="componentes">Componentes</option>
                  <option value="monitores">Monitores</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3" controlId="modal-subcategory">
                <Form.Label className="fw-bold">Subcategoría</Form.Label>
                <Form.Select
                  value={form.subcategory}
                  onChange={(e) => updateField('subcategory', e.target.value)}
                  disabled={subCategories.length === 0}
                >
                  <option value="">Sin subcategoría</option>
                  {subCategories.map((sub) => (
                    <option key={sub.id} value={sub.id}>{sub.name}</option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3" controlId="modal-description">
            <Form.Label className="fw-bold">Descripción *</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="Características principales del producto..."
              isInvalid={Boolean(errors.description)}
            />
            <Form.Control.Feedback type="invalid">{errors.description}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group controlId="modal-image">
            <Form.Label className="fw-bold">Imagen *</Form.Label>
            <Form.Control
              type="text"
              value={form.image.startsWith('data:') ? '' : form.image}
              onChange={(e) => updateField('image', e.target.value)}
              placeholder="URL de la imagen (ej: /img/mouse/1.webp)"
              isInvalid={Boolean(errors.image)}
            />
            <Form.Control.Feedback type="invalid">{errors.image}</Form.Control.Feedback>

            <ImageUploadRow>
              <FileUploadBtn>
                <FaUpload size={13} />
                {processingImage ? 'Procesando...' : 'Subir archivo'}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  disabled={processingImage || saving}
                />
              </FileUploadBtn>

              {form.image && (
                <RemoveImageBtn
                  type="button"
                  onClick={() => {
                    updateField('image', '');
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  disabled={saving}
                >
                  <FaTimes size={11} /> Quitar
                </RemoveImageBtn>
              )}
            </ImageUploadRow>

            {imageError && <FieldError>{imageError}</FieldError>}

            <ImagePreview>
              {form.image ? (
                <img src={form.image} alt="Vista previa" />
              ) : (
                <PreviewEmpty><FaRegImage size={24} /> Sin imagen</PreviewEmpty>
              )}
            </ImagePreview>
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" disabled={saving || processingImage}>
            {saving ? (
              <Spinner size={18} label="Guardando..." />
            ) : (
              mode === 'edit' ? 'Guardar cambios' : 'Publicar producto'
            )}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default ProductFormModal;

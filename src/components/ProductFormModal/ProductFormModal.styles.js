import styled from 'styled-components';

export const FieldError = styled.span`
  display: block;
  margin-top: 0.35rem;
  color: var(--btn-danger);
  font-size: 0.82rem;
`;

export const ImageUploadRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.6rem;
  flex-wrap: wrap;
`;

export const FileUploadBtn = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 0.9rem;
  border: 1px dashed var(--border-color);
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-color);
  margin: 0;

  &:hover {
    border-color: var(--btn-primary);
    color: var(--btn-primary);
  }

  input {
    display: none;
  }
`;

export const RemoveImageBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background: none;
  border: none;
  color: var(--btn-danger);
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 600;
`;

export const ImagePreview = styled.div`
  margin-top: 0.75rem;
  min-height: 90px;
  border: 1px solid var(--border-color);
  border-radius: 10px;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;

  img {
    max-width: 160px;
    max-height: 120px;
    object-fit: contain;
  }
`;

export const PreviewEmpty = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #9ca3af;
  font-size: 0.9rem;
`;

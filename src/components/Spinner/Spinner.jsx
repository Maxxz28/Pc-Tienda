import { SpinnerWrapper, SpinnerRing, SpinnerLabel } from './Spinner.styles';

const Spinner = ({ size = 32, label = '', center = false }) => {
  return (
    <SpinnerWrapper $center={center} role="status" aria-live="polite">
      <SpinnerRing $size={size} />
      {label && <SpinnerLabel>{label}</SpinnerLabel>}
    </SpinnerWrapper>
  );
};

export default Spinner;

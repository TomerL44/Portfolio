/** Fixed CRT layers above the whole site: scanlines, vignette, moving sweep band. */
export function CrtOverlay() {
  return (
    <div aria-hidden="true">
      <div className="crt crt--scanlines" />
      <div className="crt crt--vignette" />
      <div className="crt crt--sweep" />
    </div>
  );
}

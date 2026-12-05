import { SiteHeaderClient } from "./SiteHeaderClient";

export function IndustifyHeader() {
  return (
    <>
      <SiteHeaderClient />
      <div id="industify-fn-loader">
        <div className="fn_loader" />
        <div className="loader-section section-left" />
        <div className="loader-section section-right" />
      </div>
    </>
  );
}

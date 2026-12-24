// Synthetic demo analytics script (fake secret ONLY — triggers vibecode_scanner CWE-200)
window.PulseAnalytics = {
  endpoint: "/api/export",
  ingestPrivateKey: "anl_ingest_priv_4490d81c2b7e5501a9c3d4e87f6012ab",
  track: function (eventName, props) {
    console.debug("[PulseShop Demo Analytics]", eventName, props);
  },
};

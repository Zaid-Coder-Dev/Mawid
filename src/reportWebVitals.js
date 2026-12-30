const reportWebVitals = onPerfEntry => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import('web-vitals').then(item => {
      item.getCLS(onPerfEntry);
      item.getFID(onPerfEntry);
      item.getFCP(onPerfEntry);
      item.getLCP(onPerfEntry);
      item.getTTFB(onPerfEntry);
    });
  }
};

export default reportWebVitals;

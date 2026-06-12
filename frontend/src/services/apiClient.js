export const apiClient = {
  fetchData: async (path) => {
    try {
      const res = await fetch(`http://backend:8080${path}`);
      const data = await res.json();
      return { data, status: res.status };
    } catch (e) {
      return { data: { title: 'Error 500', text: 'Backend unreachable' }, status: 500 };
    }
  }
};

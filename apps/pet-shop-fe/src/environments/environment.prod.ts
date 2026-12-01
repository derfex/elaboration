const root = 'https://ssdev.superagent.ru/TestApp/'

export const environment = {
  backendAPI: {
    categories: {
      readList: root + 'Values/GetParents',
    },
    products: {
      readList: root + 'Values/GetAll',
    },
    root,
  },
  production: true,
}

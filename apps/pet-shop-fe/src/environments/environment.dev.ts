// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

const root = 'https://ssdev.superagent.ru/TestApp/'

export const environment = {
  API: {
    categories: {
      readList: 'data/product-categories.json',
    },
    products: {
      readList: 'data/products.json',
    },
    root,
  },
  production: false,
}

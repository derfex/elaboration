// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

const root = ''

export const environment = {
  backendAPI: {
    categories: {
      readList: root + 'data/product-categories.json',
    },
    products: {
      readList: root + 'data/products.json',
    },
    root,
  },
  production: false,
}

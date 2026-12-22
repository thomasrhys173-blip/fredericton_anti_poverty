// global.d.ts
import { IStaticMethods } from 'flyonui/flyonui'

declare global {
  interface Window {
    // Optional third-party libraries
    _: any
    DataTable: any
    Dropzone: any

    HSStaticMethods: IStaticMethods
  }
}

export {}

export namespace IApi {
  export namespace Products {
    export interface Response {
      data: Array<IEntity.Product>;
    }
  }
}

export declare namespace IEntity {
  export interface Product {
    id: number;
    name: string;
    price: string;
    image: string;
    rating: string;
    category: string;
    stockCount: number;
  }
}

export declare namespace IForm {}

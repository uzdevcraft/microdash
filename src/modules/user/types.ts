export namespace IApi {
  export namespace User {
    export interface Response {
      data: IEntity.User;
    }
  }
}

export declare namespace IEntity {
  export interface User {
    id: number;
    job: string;
    email: string;
    avatar: string;
    fullName: string;
    userName: string;
    password: string;
  }

  export interface FavoriteList {}
}

export declare namespace IForm {
  export interface UpdatePersonal {
    job: string;
    email: string;
    fullName: string;
    userName: string;
  }

  export interface UpdatePassword {
    password: string;
    confirmPassword: string;
  }

  export interface UpdateLinks {
    socailLinks: string;
  }
}

export declare namespace IContext {
  export interface Props {}
  export interface Value {
    methods: {
      setIsAuthenticated: (value: boolean) => void;
      setIsFetched: (value: boolean) => void;
      setProfile: (profile: IEntity.Profile) => void;
      setTheme: (theme: 'dark' | 'light') => void;
      setAccessToken: (accessToken: string) => void;
    };
    state: State;
  }

  export interface State {
    isAuthenticated: boolean;
    isFetched: boolean;
    profile: IEntity.Profile;
    theme: IEntity.Theme;
    accessToken: string;
  }
}

export declare namespace IApi {
  export namespace Profile {
    export interface Request {}

    export interface Response {}
  }

  export namespace Token {
    export interface Response {
      access: string;
      refresh: string;
    }
  }

  export namespace Auth {
    export type Response = IEntity.User[];
  }
}

export declare namespace IEntity {
  export interface User {
    id: string;
    avatar: string;
    userName: string;
    password: string;
  }

  export interface Profile {}

  export type Theme = 'dark' | 'light';
}

export declare namespace IQuery {}

export declare namespace IMutation {}

export declare namespace IForm {
  export interface Login {
    userName: string;
    password: string;
  }

  export interface Register {
    email: string;
    userName: string;
    password: string;
    confirmPassword: string;
  }
}

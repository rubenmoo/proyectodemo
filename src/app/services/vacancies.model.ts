export interface Vacancy {
    vacanT_ID: string;
    vacanT_NUM: string;
    vacanT_CREATED: string;
    vacanT_INITIAL_SALARY: number;
    vacanT_SALARY: number;
    vacanT_DESCRIPTION?: string;
    comP_NAME?: string;
    broF_COUNTRY_NAME?: string;
    paymentModalityName?: string;
    joB_NAME?: string;
  }
  
  export interface VacanciesResponse {
    pagination: {
      totaL_COUNT: number;
      totaL_PAGES: number;
    };
    vacancies: Vacancy[];
  }
  
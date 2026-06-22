import { createSimpleRestDataProvider } from "@refinedev/rest/simple-rest";
    import { DataProvider , BaseRecord, GetListResponse, GetListParams} from "@refinedev/core";
import mockSubjects from "./mockSubjects";
// export const { dataProvider, kyInstance } = createSimpleRestDataProvider({
//   apiURL: API_URL,
// });
 
export const dataProvider : DataProvider = {
  getList : async<TData extends BaseRecord = BaseRecord>({resource} : GetListParams) : Promise<GetListResponse<TData>> => {
    
    if (resource !== 'subjects') return { data : [], total : 0  }

    return { data : mockSubjects as unknown as TData[], total : mockSubjects.length }
  },

  getOne : async() => { throw new Error('This function is not present in the mock data')},
  create : async() => { throw new Error('This function is not present in the mock data')},
  update : async() => { throw new Error('This function is not present in the mock data')},
  deleteOne : async() => { throw new Error('This function is not present in the mock data')},

  getApiUrl : () => ''
}
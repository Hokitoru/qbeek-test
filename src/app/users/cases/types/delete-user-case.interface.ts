export interface IDeleteUserCase {
  execute(payload: TDeleteUserCasePayload): Promise<void>;
}

export type TDeleteUserCasePayload = {
  id: string;
};

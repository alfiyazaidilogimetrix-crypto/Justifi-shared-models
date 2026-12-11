import { Model, Optional } from "sequelize";
export interface DatasetApiKeyAttributes {
    api_key: string;
    user_id?: number | null;
    customer: string;
    email: string;
    rpm_limit: number;
    expires_at: Date;
    revoked: boolean;
    calls_this_cycle: number;
    last_used_at?: Date | null;
    created_at?: Date;
    updated_at?: Date;
}
export interface DatasetApiKeyCreationAttributes extends Optional<DatasetApiKeyAttributes, "user_id" | "email" | "rpm_limit" | "revoked" | "calls_this_cycle" | "last_used_at" | "created_at" | "updated_at"> {
}
export declare class DatasetApiKey extends Model<DatasetApiKeyAttributes, DatasetApiKeyCreationAttributes> implements DatasetApiKeyAttributes {
    api_key: string;
    user_id: number | null;
    customer: string;
    email: string;
    rpm_limit: number;
    expires_at: Date;
    revoked: boolean;
    calls_this_cycle: number;
    last_used_at: Date | null;
    readonly created_at: Date;
    readonly updated_at: Date;
}
//# sourceMappingURL=dataset_api_key.d.ts.map
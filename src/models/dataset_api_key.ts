import { Model, DataTypes, Optional } from "sequelize";
import sequelize from "../config/db";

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

export interface DatasetApiKeyCreationAttributes
  extends Optional<
    DatasetApiKeyAttributes,
    "user_id" | "email" | "rpm_limit" | "revoked" | "calls_this_cycle" | "last_used_at" | "created_at" | "updated_at"
  > {}

export class DatasetApiKey
  extends Model<DatasetApiKeyAttributes, DatasetApiKeyCreationAttributes>
  implements DatasetApiKeyAttributes
{
  public api_key!: string;
  public user_id!: number | null;
  public customer!: string;
  public email!: string;
  public rpm_limit!: number;
  public expires_at!: Date;
  public revoked!: boolean;
  public calls_this_cycle!: number;
  public last_used_at!: Date | null;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

DatasetApiKey.init(
  {
    api_key: {
      type: DataTypes.STRING(128),
      primaryKey: true,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    customer: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: "",
    },
    rpm_limit: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 30,
    },
    expires_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    revoked: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    calls_this_cycle: {
      type: DataTypes.BIGINT,
      allowNull: false,
      defaultValue: 0,
    },
    last_used_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "dataset_api_keys",
    timestamps: true,
    underscored: true,
    indexes: [
      {
        fields: ["user_id", "revoked", "expires_at"],
      },
    ],
  }
);

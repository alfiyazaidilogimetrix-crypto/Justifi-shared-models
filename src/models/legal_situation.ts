import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/db';

export interface LegalSituationContent {
  headnotes?: {
    issue?: string;
    shortAnswer?: string;
    applicableLaw?: string;
    substantiveProvisions?: string[];
    proceduralProvisions?: string[];
    operativePrinciple?: string;
  };
  precedents?: Array<{
    caseName: string;
    citation?: string;
    proposition: string;
    extract?: string;
  }>;
  practicalAnalysis?: string[];
  rawMarkdown?: string;
}

export interface LegalSituationAttributes {
  id: number;
  number?: number | null;
  category: string;
  situation: string;
  slug: string;
  content?: LegalSituationContent | null;
  seo_title?: string | null;
  seo_description?: string | null;
  is_published: boolean;
  source_chat_id?: number | null;
  created_by?: number | null;
  created_at?: Date;
  updated_at?: Date;
}

export interface LegalSituationCreationAttributes
  extends Optional<
    LegalSituationAttributes,
    | 'id'
    | 'number'
    | 'content'
    | 'seo_title'
    | 'seo_description'
    | 'is_published'
    | 'source_chat_id'
    | 'created_by'
    | 'created_at'
    | 'updated_at'
  > {}

class LegalSituation
  extends Model<LegalSituationAttributes, LegalSituationCreationAttributes>
  implements LegalSituationAttributes
{
  public id!: number;
  public number?: number | null;
  public category!: string;
  public situation!: string;
  public slug!: string;
  public content?: LegalSituationContent | null;
  public seo_title?: string | null;
  public seo_description?: string | null;
  public is_published!: boolean;
  public source_chat_id?: number | null;
  public created_by?: number | null;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

LegalSituation.init(
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },
    number: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    category: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    situation: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING(500),
      allowNull: false,
      unique: true,
    },
    content: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    seo_title: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    seo_description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    is_published: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    source_chat_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    created_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'LegalSituation',
    tableName: 'legal_situations',
    timestamps: true,
    underscored: true,
    indexes: [
      { unique: true, fields: ['slug'] },
      { fields: ['category'] },
      { fields: ['is_published'] },
    ],
  }
);

export default LegalSituation;

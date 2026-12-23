import { Model, Optional } from 'sequelize';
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
export interface LegalSituationCreationAttributes extends Optional<LegalSituationAttributes, 'id' | 'number' | 'content' | 'seo_title' | 'seo_description' | 'is_published' | 'source_chat_id' | 'created_by' | 'created_at' | 'updated_at'> {
}
declare class LegalSituation extends Model<LegalSituationAttributes, LegalSituationCreationAttributes> implements LegalSituationAttributes {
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
    readonly created_at: Date;
    readonly updated_at: Date;
}
export default LegalSituation;
//# sourceMappingURL=legal_situation.d.ts.map
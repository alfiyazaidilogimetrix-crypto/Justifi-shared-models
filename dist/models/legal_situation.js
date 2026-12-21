"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = __importDefault(require("../config/db"));
class LegalSituation extends sequelize_1.Model {
}
LegalSituation.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
    },
    number: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    category: {
        type: sequelize_1.DataTypes.STRING(150),
        allowNull: false,
    },
    situation: {
        type: sequelize_1.DataTypes.STRING(500),
        allowNull: false,
    },
    slug: {
        type: sequelize_1.DataTypes.STRING(500),
        allowNull: false,
        unique: true,
    },
    content: {
        type: sequelize_1.DataTypes.JSONB,
        allowNull: true,
    },
    seo_title: {
        type: sequelize_1.DataTypes.STRING(500),
        allowNull: true,
    },
    seo_description: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    },
    is_published: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    },
    source_chat_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
    created_by: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
    },
}, {
    sequelize: db_1.default,
    modelName: 'LegalSituation',
    tableName: 'legal_situations',
    timestamps: true,
    underscored: true,
    indexes: [
        { unique: true, fields: ['slug'] },
        { fields: ['category'] },
        { fields: ['is_published'] },
    ],
});
exports.default = LegalSituation;
//# sourceMappingURL=legal_situation.js.map
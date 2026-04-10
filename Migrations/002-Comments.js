'use strict';
// migration untuk membuat tabel Buku dengan kolom id, judul, deskripsi, tahun, kategori, status, peminjam, imageUrl, createdAt, dan updatedAt
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Comments', {
            id: {
                type: Sequelize.UUID,
                defaultValue: Sequelize.UUIDV4,
                allowNull: false,
                primaryKey: true,
            },

            content: {
                type: Sequelize.STRING,
                allowNull: false
            }
            ,
            postId: {
                type: Sequelize.UUID,
                defaultValue: Sequelize.UUIDV4,
                allowNull: false,
                references: {
                    model: "Post",
                    key: "id",
                },
                onUpdate: "CASCADE",
                onDelete: "CASCADE",
            },
            createdAt: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.NOW,
            },
            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.NOW,
            },
            deletedAt: {
                type: Sequelize.DATE,
                allowNull: true
            }
        });

    },

    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('Comments');
    }
};
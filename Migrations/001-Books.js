'use strict';
// migration untuk membuat tabel Buku dengan kolom id, judul, deskripsi, tahun, kategori, status, peminjam, imageUrl, createdAt, dan updatedAt
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Books', {
            id: {
                type: Sequelize.UUID,
                defaultValue: Sequelize.UUIDV4,
                allowNull: false,
                primaryKey: true,
            },
           
          
            contoh_enum: {
                type: Sequelize.ENUM('novel', 'komik', 'majalah'),
                allowNull: false,
            },
            status: {
                type: Sequelize.ENUM('available', 'borrowed'),
                allowNull: false,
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
            }
        });
        
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('Buku');
    }
};
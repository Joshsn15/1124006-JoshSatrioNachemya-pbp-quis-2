'use strict';

// migration untuk membuat tabel Buku dengan kolom id, judul, deskripsi, tahun, kategori, status, peminjam, imageUrl, createdAt, dan updatedAt
/** @type {import('sequelize-cli').Migration} */
module.exports={

    async up(QueryInterface,Sequelize){
        QueryInterface.addColumn('Books','pemilikId',{
            type: Sequelize.UUID,
            allowNull: false
        }  )

    },
    async down(QueryInterface,Sequelize){
        QueryInterface.removeColumn('Books','pemilikId')
    }
}
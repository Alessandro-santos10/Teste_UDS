// Cenários:
// 1) Criar booking com sucesso (POST /booking)
// 2) Buscar booking por firstname 
// 3) Criar booking com payload inválido

describe('API - Restful Booker', () => {

    const firstname = `Joao${Date.now()}`
    let createdId

    it('CT001 - Criar booking com sucesso', () => {
        const payload = {
            firstname,
            lastname: 'Silva',
            totalprice: 123,
            depositpaid: true,
            bookingdates: {
                checkin: '2024-10-01',
                checkout: '2024-10-05'
            },
            additionalneeds: 'Breakfast'
        }

        cy.apiPost('/booking', payload).then((res) => {
            expect(res.status).to.eq(200)
            expect(res.body).to.have.property('bookingid')
            expect(res.body).to.have.property('booking')
            expect(res.body.booking.firstname).to.eq(firstname)
            expect(res.body.booking.lastname).to.eq('Silva')

            createdId = res.body.bookingid
        })
    })

    it('CT002 - Buscar booking por firstname', () => {
        cy.apiGet(`/booking?firstname=${firstname}`).then((res) => {
            expect(res.status).to.eq(200)
            expect(res.body).to.be.an('array').and.not.be.empty

            // tenta achar o  id criado 
            const ids = res.body.map((x) => x.bookingid)

            expect(ids.length).to.be.greaterThan(0)
        })
    })

    it('CT003 - Criar booking com payload inválido', () => {
        // payload inválido: sem firstname/lastname/bookingdates
        const invalid = {
            totalprice: 100,
            depositpaid: false
        }

        cy.apiPost('/booking', invalid, { failOnStatusCode: false }).then((res) => {
            expect(res.status).to.eq(500)
            expect(res.body).to.include('Internal Server Error')
        })
    })
})

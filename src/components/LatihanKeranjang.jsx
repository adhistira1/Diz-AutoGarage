import { useEffect, useState } from 'react'

export const LatihanKeranjang = () => {
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        const previousTittle = document.title;
        document.title = `Keranjang Belanja ${cartCount}`

        return () => {
            document.title = previousTittle;
        }
    }, [cartCount])

    return (
        <div>
            <p>Jumlah barang: {cartCount}</p>
            <button type="button" onClick={() => setCartCount((prev) => prev + 1)}>
                Tambah barang </button>
            <button type="button" onClick={() => setCartCount((prev) => prev > 0 ? prev - 1 : 0)}>
                Kurang barang </button>
        </div>
    )
}


import { Button } from "@base-ui/react"
import axios from "axios"
import { useEffect, useState } from "react"

const productsApi = "https://test-swagger-2ph6.onrender.com/products"
const catalogApi = "https://test-swagger-2ph6.onrender.com/catalogs"

type Product = {
    id: number
    name: string
    image: string
}

type Catalog = {
    id: number
    name: string
}

const Products = () => {
    const [data, setData] = useState<Product[]>([])
    const [catalog, setCatalog] = useState<Catalog[]>([])
    const [catalogId, setCatalogId] = useState("")

    const [dataTotalPage, setDataTotalPage] = useState(1)
    const [dataLimit, setDataLimit] = useState(5)
    const [dataPage, setDataPage] = useState(1)
    const [search, setSearch] = useState("")

    async function getProduts() {
        try {
            const { data } = await axios.get(
                `${productsApi}?page=${dataPage}&limit=${dataLimit}&search=${search}${catalogId ? `&catalogId=${catalogId}` : ""}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("access_token")}`
                    }
                }
            )

            setData(data.data)
            setDataTotalPage(data.totalPages)

            if (dataPage > data.totalPages) {
                setDataPage(data.totalPages || 1)
            }

        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        getProduts()
    }, [dataPage, dataLimit, search, catalogId])

    async function getCatalog() {
        try {
            const { data } = await axios.get(catalogApi)
            setCatalog(data)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        getCatalog()
    }, [])

    return (
        <>
            <div>
                <input
                    type="search"
                    value={search}
                    onChange={(ev) => {
                        setSearch(ev.target.value)
                        setDataPage(1)
                    }}
                />

                <select
                    value={catalogId}
                    onChange={(ev) => {
                        setCatalogId(ev.target.value)
                        setDataPage(1)
                    }}
                >
                    <option value="">Все категории</option>

                    {catalog.map(el => (
                        <option key={el.id} value={el.id}>
                            {el.name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                {data.map(el => (
                    <div key={el.id}>
                        <h2>{el.name}</h2>
                        <h1>{el.id}</h1>
                        <img src={el.image} alt={el.name} />
                    </div>
                ))}
            </div>

            <div>
                <select
                    value={dataLimit}
                    onChange={(e) => {
                        setDataLimit(Number(e.target.value))
                        setDataPage(1)
                    }}
                >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                </select>
            </div>

            <div>
                {Array(dataTotalPage).fill(null).map((_, i) => i + 1).map((page) => (
                    <Button
                        key={page}
                        onClick={() => setDataPage(page)}
                        className={`p-5 border rounded-xl cursor-pointer ${
                            dataPage === page ? "bg-gray-100" : ""
                        }`}
                    >
                        {page}
                    </Button>
                ))}
            </div>
        </>
    )
}

export default Products

import React, { useEffect, useState } from 'react'
import { addproduct, deleteproduct, getallproduct, updateproduct } from '../service'

const Showproduct = () => {
    const [product, setProduct] = useState([])
    const [fromdata, setFromdata] = useState({ proid: "", proname: "", proprice: "" })

    //for Edit
    const [editid, setEdit] = useState(null)

    useEffect(() => {
        loaddata()
    }, [])

    const loaddata = () => {
        getallproduct().
            then((res) => {
                setProduct(res.data) //res.data -->all data print 
            })
            .catch((err) => {
                console.log(err)
            })
    }
    const refershData = () => {
        setFromdata({ proid: "", proname: "", proprice: "" })
    }
    const handlechange = (e) => {
        const { name, value } = e.target;
        setFromdata({ ...fromdata, [name]: value })

    }
    const handlesubmit = (e) => {
        e.preventDefault()

        if (editid) {
            updateproduct(editid, fromdata).then((res) => {
                console.log("Added ", res.data);
                alert("Product updated")
                loaddata();
                setEdit(null)
                refershData();
            }).catch((err) => {
                console.log(err)
            })

        } else {
            addproduct(fromdata).then((res) => {
                console.log("Added ", res);
                alert("Product Added")
                loaddata();
                refershData();
            }).catch((err) => {
                console.log(err)
            })
        }



    }

    const handledelete = (id) => {
        deleteproduct(id).then((res) => {
            alert("Product Delete")
            loaddata();
        }).catch((err) => {
            console.log(err)
        })

    }

    const handleupdate = (pro) => {
        setEdit(pro.id)

        setFromdata({ proid: pro.proid, proname: pro.proname, proprice: pro.proprice })

    }

    return (
        <div>
            <h1>All product Data</h1>
            <table border='1'>
                <thead>
                    <tr>
                        <th>Product ID</th>
                        <th>Product Name</th>
                        <th>Product Price</th>
                        <th>Action</th>

                    </tr>
                </thead>
                <tbody>
                    {
                        product.map((pro) => (
                            <tr key={pro.id}>
                                <td>{pro.proid}</td>
                                <td>{pro.proname}</td>
                                <td>{pro.proprice}</td>
                                <td>
                                    <button onClick={() => handleupdate(pro)}>Edit</button> {""}
                                    <button onClick={() => handledelete(pro.id)}>Delete</button>

                                </td>

                            </tr>
                        ))
                    }
                </tbody>
            </table>
            <h1>{editid ? "Update Product" :"Add Product "}</h1>
            <form onSubmit={handlesubmit}>
                Enter Id :
                <input type="text" value={fromdata.proid} name='proid' onChange={handlechange} /><br /><br />
                Enter Name :
                <input type="text" value={fromdata.proname} name='proname' onChange={handlechange} /><br /><br />
                Enter Price :
                <input type="text" value={fromdata.proprice} name='proprice' onChange={handlechange} /><br /><br />
                <button>{editid ? "Update Product" :"Add Product "}</button>
            </form>
        </div>
    )
}

export default Showproduct

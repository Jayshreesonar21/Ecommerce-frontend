import React, { useEffect, useState } from 'react';
import { listProducts } from '../../api/product.api';

export default function ProductList() {
  const [data, setData] = useState<any>({ items: [], meta: {} });
  const [page, setPage] = useState(1);

  useEffect(() => {
    (async () => {
      const res = await listProducts({ page, limit: 10 });
      setData(res.data);
    })();
  }, [page]);

  return (
    <div>
      {data.items.map((p: any) => (
        <div key={p.id}>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <div>Price: {p.price}</div>
        </div>
      ))}
      <div>
        <button disabled={page <= 1} onClick={() => setPage(p => p-1)}>Prev</button>
        <button onClick={() => setPage(p => p+1)}>Next</button>
      </div>
    </div>
  );
}

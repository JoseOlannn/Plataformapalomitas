import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { ReactFlow, Controls, Background } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

const InventoryFlow = () => {
  const inventory = useSelector((state) => state.inventory.items);

  const { nodes, edges } = useMemo(() => {
    const centralNode = {
      id: 'center',
      data: { label: '🍿 Palomitas Premium' },
      position: { x: 250, y: 50 },
      type: 'input',
      style: {
        background: 'var(--primary)',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        padding: '10px 20px',
        fontWeight: 'bold',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }
    };

    const newNodes = [centralNode];
    const newEdges = [];

    inventory.forEach((item, index) => {
      const xOffset = (index % 3) * 200;
      const yOffset = Math.floor(index / 3) * 150 + 150;

      const nodeId = `item-${item.id}`;
      
      newNodes.push({
        id: nodeId,
        data: { 
          label: (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px' }}>{item.imageEmoji}</div>
              <div style={{ fontWeight: 'bold', marginTop: '5px' }}>{item.name}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>${item.price.toFixed(2)}</div>
            </div>
          ) 
        },
        position: { x: xOffset + 50, y: yOffset },
        style: {
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '15px',
          width: '150px'
        }
      });

      newEdges.push({
        id: `edge-${item.id}`,
        source: 'center',
        target: nodeId,
        animated: true,
        style: { stroke: 'var(--primary)' }
      });
    });

    return { nodes: newNodes, edges: newEdges };
  }, [inventory]);

  return (
    <div style={{ width: '100%', height: '400px', background: 'var(--background)', borderRadius: '12px', border: '1px solid var(--border)', marginTop: '2rem', overflow: 'hidden' }}>
      <ReactFlow 
        nodes={nodes} 
        edges={edges}
        fitView
      >
        <Background color="var(--text-secondary)" gap={16} />
        <Controls />
      </ReactFlow>
    </div>
  );
};

export default InventoryFlow;

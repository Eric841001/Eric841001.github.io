import React, {useEffect, useRef, useState} from 'react';

const textOf = node => React.Children.toArray(node).map(child =>
  React.isValidElement(child) ? textOf(child.props.children) : String(child),
).join('').trim();

function findHeaders(children) {
  for (const child of React.Children.toArray(children)) {
    if (!React.isValidElement(child)) continue;
    if (child.type === 'thead') {
      const row = React.Children.toArray(child.props.children).find(e => React.isValidElement(e) && e.type === 'tr');
      return row ? React.Children.toArray(row.props.children).filter(React.isValidElement).map(e => textOf(e.props.children)) : [];
    }
  }
  return [];
}
function complexCells(children) {
  return React.Children.toArray(children).some(child => React.isValidElement(child) &&
    (Number(child.props.colSpan || 1) > 1 || Number(child.props.rowSpan || 1) > 1 || complexCells(child.props.children)));
}
function labelRows(children, labels) {
  return React.Children.map(children, child => {
    if (!React.isValidElement(child)) return child;
    if (child.type === 'tr') {
      let column = 0;
      return React.cloneElement(child, {role: 'row'}, React.Children.map(child.props.children, cell => {
        if (!React.isValidElement(cell) || !['td', 'th'].includes(cell.type)) return cell;
        const label = labels[column++];
        return React.cloneElement(cell, cell.type === 'td' ? {'data-label': label, role: 'cell'} : {scope: 'col', role: 'columnheader'});
      }));
    }
    return React.cloneElement(child, undefined, labelRows(child.props.children, labels));
  });
}
export default function ResponsiveTable({children, className = '', ...props}) {
  const labels = findHeaders(children);
  const cards = labels.length >= 2 && labels.length <= 4 && !complexCells(children);
  const baseLabel = labels.length ? labels.join(' / ') : '데이터 표';
  const viewport = useRef(null);
  const [label, setLabel] = useState(baseLabel);
  const [scrollable, setScrollable] = useState(!cards);
  // 같은 머리글을 쓰는 표가 여러 개면 번호를 붙여 영역 이름을 구분하고,
  // 실제로 가로 스크롤이 생길 때만 키보드 포커스를 받게 한다.
  useEffect(() => {
    const el = viewport.current;
    if (!el) return undefined;
    const same = [...document.querySelectorAll('.kc-table-viewport')].filter(v => v.dataset.baseLabel === baseLabel);
    if (same.length > 1) setLabel(`${baseLabel} (표 ${same.indexOf(el) + 1})`);
    const measure = () => setScrollable(el.scrollWidth > el.clientWidth + 1);
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [baseLabel]);
  return (
    <div className={cards ? 'kc-table-region' : 'kc-table-region kc-table-region--scroll'}>
      {!cards && <p className="kc-table-scroll-hint">표를 좌우로 스크롤하면 모든 열을 볼 수 있습니다.</p>}
      <div ref={viewport} className="kc-table-viewport" role="region" data-base-label={baseLabel} aria-label={label} tabIndex={scrollable ? 0 : undefined}>
        <table {...props} data-columns={labels.length} role="table" className={`${className} ${cards ? 'kc-responsive-table' : ''}`.trim()}>{cards ? labelRows(children, labels) : children}</table>
      </div>
    </div>
  );
}

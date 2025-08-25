
import React from 'react';

type MarkdownRendererProps = {
  content: string;
};

// This is a simplified renderer. For full markdown support, a library like react-markdown would be better.
export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const elements = content.split('\n').map((line, index) => {
    // Bold text: **text**
    const boldedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // URLs: [text](url)
    const linkedLine = boldedLine.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-primary underline hover:text-primary/80">$1</a>');

    if (linkedLine.startsWith('### ')) {
      return <h3 key={index} className="text-xl font-semibold mt-4 mb-2 font-headline" dangerouslySetInnerHTML={{ __html: linkedLine.substring(4) }} />;
    }
    if (linkedLine.startsWith('## ')) {
      return <h2 key={index} className="text-2xl font-semibold mt-6 mb-3 border-b pb-2 font-headline" dangerouslySetInnerHTML={{ __html: linkedLine.substring(3) }} />;
    }
    if (linkedLine.startsWith('# ')) {
      return <h1 key={index} className="text-3xl font-bold mt-8 mb-4 border-b pb-2 font-headline" dangerouslySetInnerHTML={{ __html: linkedLine.substring(2) }} />;
    }
    
    if (linkedLine.match(/^(\*|-)\s/)) {
      const itemContent = linkedLine.substring(linkedLine.indexOf(' ') + 1);
      return (
        <li key={index} className="list-disc" dangerouslySetInnerHTML={{ __html: itemContent }} />
      );
    }
    
    if (linkedLine.match(/^\d+\.\s/)) {
        const itemContent = linkedLine.replace(/^\d+\.\s/, '');
      return (
        <li key={index} className="list-decimal" dangerouslySetInnerHTML={{ __html: itemContent }} />
      );
    }

    if (linkedLine.trim() === '') {
        return null;
    }

    return <p key={index} className="my-3 leading-relaxed" dangerouslySetInnerHTML={{ __html: linkedLine }} />;
  }).filter(Boolean);

  // Group list items
  const groupedElements = [];
  let currentList: { type: 'ul' | 'ol'; items: (React.ReactElement | null)[] } | null = null;

  elements.forEach((el, index) => {
    if (el && el.type === 'li') {
      const listType = el.props.className.includes('list-disc') ? 'ul' : 'ol';
      if (!currentList) {
        currentList = { type: listType, items: [el] };
      } else if (currentList.type === listType) {
        currentList.items.push(el);
      } else {
        // Different list type, push old and start new
        const oldListType = currentList.type;
        groupedElements.push(React.createElement(oldListType, { key: `list-${index-1}`, className: 'space-y-2 my-4 pl-5' }, currentList.items));
        currentList = { type: listType, items: [el] };
      }
    } else {
      if (currentList) {
        const listType = currentList.type;
        groupedElements.push(React.createElement(listType, { key: `list-${index-1}`, className: 'space-y-2 my-4 pl-5' }, currentList.items));
        currentList = null;
      }
      groupedElements.push(el);
    }
  });

  if (currentList) {
    const listType = currentList.type;
    groupedElements.push(React.createElement(listType, { key: 'list-final', className: 'space-y-2 my-4 pl-5' }, currentList.items));
  }


  return <div className="space-y-4">{groupedElements}</div>;
}

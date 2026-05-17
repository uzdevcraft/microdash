type FormatOptions = {
  capitalize?: boolean;
  separator?: string;
  endWith?: string;
};

function formatArrayToString(arr: string[], options: FormatOptions = {}): string {
  if (!arr.length) return '';

  const { capitalize = false, separator = ', ', endWith = '.' } = options;

  const processed = arr.map(item => {
    if (!capitalize) return item;
    return item.charAt(0).toUpperCase() + item.slice(1);
  });

  return processed.join(separator) + endWith;
}

export default formatArrayToString;

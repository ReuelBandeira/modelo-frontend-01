/**
 * Defines the structure for allowed HTML tags and their attributes.
 * The key is the tag name (lowercase) and the value is an array of allowed attribute names.
 */
interface AllowedTags {
  [tagName: string]: string[];
}

/**
 * Defines the structure for specific allowed values for attributes.
 * The key is the tag name, and the value is an object where the key is the attribute name
 * and the value is the exact allowed value for that attribute.
 */
interface AllowedAttributeValues {
  [tagName: string]: {
    [attributeName: string]: string;
  };
}

/**
 * Sanitizes an HTML string, allowing only specific tags and attributes.
 * This function is designed to be executed in a browser environment.
 *
 * @param {string} htmlString The HTML string to be sanitized.
 * @returns {string} The sanitized HTML string.
 */
export function sanitizeHtmlString(htmlString: string): string {
  const tempDiv: HTMLDivElement = document.createElement('div');
  tempDiv.innerHTML = htmlString;

  const allowedTags: AllowedTags = {
    strong: ['style'],
    div: [],
  };

  const allowedAttributeValues: AllowedAttributeValues = {
    strong: {
      style: 'font-weight: 500;',
    },
  };

  const hasOwnProperty = Object.prototype.hasOwnProperty;

  /**
   * Recursive function to traverse and sanitize each node of the DOM tree.
   * @param {Node} node The current DOM node to be sanitized.
   */
  function sanitizeNode(node: Node): void {
    if (node.nodeType === Node.ELEMENT_NODE) {
      const element = node as HTMLElement;
      const tagName: string = element.tagName.toLowerCase();

      if (hasOwnProperty.call(allowedTags, tagName)) {
        const allowedAttrsForTag: string[] = allowedTags[tagName];
        const attributesToRemove: string[] = [];

        Array.from(element.attributes).forEach((attr: Attr) => {
          const attrName: string = attr.name.toLowerCase();
          const attrValue: string = attr.value;

          if (attrName.startsWith('on')) {
            attributesToRemove.push(attr.name);
            return;
          }

          if (
            (attrName === 'href' || attrName === 'src') &&
            attrValue.toLowerCase().includes('javascript:')
          ) {
            attributesToRemove.push(attr.name);
            return;
          }

          if (!allowedAttrsForTag.includes(attrName)) {
            attributesToRemove.push(attr.name);
          } else {
            const specificAllowedValues = allowedAttributeValues[tagName];
            if (specificAllowedValues && specificAllowedValues[attrName]) {
              if (specificAllowedValues[attrName] !== attrValue) {
                attributesToRemove.push(attr.name);
              }
            }
          }
        });

        attributesToRemove.forEach((attrName: string) => {
          element.removeAttribute(attrName);
        });

        for (let i = element.childNodes.length - 1; i >= 0; i--) {
          sanitizeNode(element.childNodes[i]);
        }
      } else {
        if (element.parentNode) {
          element.parentNode.removeChild(element);
        }
      }
    } else if (node.nodeType === Node.COMMENT_NODE) {
      if (node.parentNode) {
        node.parentNode.removeChild(node);
      }
    }
  }

  for (let i = tempDiv.childNodes.length - 1; i >= 0; i--) {
    sanitizeNode(tempDiv.childNodes[i]);
  }

  return tempDiv.innerHTML;
}

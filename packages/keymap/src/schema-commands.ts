import type { Command, PmEditorState } from '@type-editor/editor-types';

type NodeType = PmEditorState['schema']['nodes'][string];
type MarkType = PmEditorState['schema']['marks'][string];

/**
 * Creates a command that resolves the named node type from the schema of the
 * current editor state, so the key bindings also work with extended schemas.
 * The command does nothing if the schema doesn't define the node type.
 */
export function withNodeType(name: string, create: (nodeType: NodeType) => Command): Command {
    return (state, dispatch, view): boolean => {
        const nodeType: NodeType | undefined = state.schema.nodes[name];
        return nodeType ? create(nodeType)(state, dispatch, view) : false;
    };
}

/**
 * Creates a command that resolves the named mark type from the schema of the
 * current editor state, so the key bindings also work with extended schemas.
 * The command does nothing if the schema doesn't define the mark type.
 */
export function withMarkType(name: string, create: (markType: MarkType) => Command): Command {
    return (state, dispatch, view): boolean => {
        const markType: MarkType | undefined = state.schema.marks[name];
        return markType ? create(markType)(state, dispatch, view) : false;
    };
}

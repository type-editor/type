import {CoreNodeView} from '@type-editor/adapter-core';
import {nanoid} from 'nanoid';
import {defineComponent, h, markRaw, provide, shallowRef, Teleport} from 'vue';

import type {VueRenderer, VueRendererComponent} from '../VueRenderer';
import type {NodeViewContext} from './nodeViewContext';
import {nodeViewContext} from './nodeViewContext';
import type {VueNodeViewComponent} from './VueNodeViewOptions';

/**
 * Vue-specific node view that bridges a {@link CoreNodeView} with the Vue
 * rendering pipeline.  Provides reactive context to descendant components via
 * Vue's `provide`/`inject` mechanism.
 */
export class VueNodeView extends CoreNodeView<VueNodeViewComponent> implements VueRenderer<NodeViewContext> {

    private readonly _key: string = nanoid();
    private readonly _context: NodeViewContext;

    constructor(...args: ConstructorParameters<typeof CoreNodeView<VueNodeViewComponent>>) {
        super(...args);

        this._context = {
            contentRef: (element): void => {
                const target = element as Element | null;
                if (target?.nodeType === Node.ELEMENT_NODE && this.contentDOM && target.firstChild !== this.contentDOM) {
                    target.appendChild(this.contentDOM);
                }
            },
            dom: this.dom,
            view: this.view,
            getPos: (): number | undefined => this.getPos(),
            setAttrs: (attrs): void => { this.setAttrs(attrs); },
            node: shallowRef(this.node),
            selected: shallowRef(this.selected),
            decorations: shallowRef(this.decorations),
            innerDecorations: shallowRef(this.innerDecorations),
        };
    }

    get context(): NodeViewContext {
        return this._context;
    }

    get key(): string {
        return this._key;
    }

    public updateContext(): void {
        const ctx = this._context;
        ctx.node.value = this.node;
        ctx.selected.value = this.selected;
        ctx.decorations.value = this.decorations;
        ctx.innerDecorations.value = this.innerDecorations;
    };

    public render(): VueRendererComponent {
        const UserComponent: VueNodeViewComponent = this.component;

        return markRaw(
            defineComponent({
                name: 'ProsemirrorNodeView',
                setup: () => {
                    provide(nodeViewContext, this.context);
                    return () => h(Teleport, {key: this._key, to: this.dom}, [h(UserComponent)]);
                },
            }),
        ) as VueRendererComponent;
    };
}
